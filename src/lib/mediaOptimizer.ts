import { supabase } from "@/lib/supabase";

export const MEDIA_BUCKET = "portfolio-media";
export const FREE_TIER_STORAGE_BYTES = 1024 * 1024 * 1024; // 1 GB Free Tier reference
export const MAX_VIDEO_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MB cap per uploaded video
export const MAX_IMAGE_WIDTH = 1600;
const WEBP_QUALITY = 0.82;

export interface ParsedVideoUrl {
  provider: "youtube" | "vimeo" | "direct";
  embedUrl: string;
  thumbnailUrl?: string;
}

/**
 * Safely parses YouTube, Vimeo, or direct https:// MP4/WebM URLs.
 * Rejects javascript:, data:, and unsafe protocols.
 */
export function parseVideoUrl(rawUrl: string): ParsedVideoUrl | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

  // YouTube (watch, youtu.be, shorts, embed)
  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtu.be") {
    let videoId = "";
    if (host === "youtu.be") {
      videoId = parsed.pathname.slice(1).split("/")[0];
    } else if (parsed.pathname.startsWith("/shorts/")) {
      videoId = parsed.pathname.split("/shorts/")[1]?.split("/")[0] ?? "";
    } else if (parsed.pathname.startsWith("/embed/")) {
      videoId = parsed.pathname.split("/embed/")[1]?.split("/")[0] ?? "";
    } else {
      videoId = parsed.searchParams.get("v") ?? "";
    }

    if (/^[a-zA-Z0-9_-]{6,15}$/.test(videoId)) {
      return {
        provider: "youtube",
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
        thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      };
    }
    return null;
  }

  // Vimeo
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const match = parsed.pathname.match(/(\d{6,12})/);
    if (match) {
      return {
        provider: "vimeo",
        embedUrl: `https://player.vimeo.com/video/${match[1]}`,
      };
    }
    return null;
  }

  // Direct MP4 / WebM URL
  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(parsed.pathname + parsed.search)) {
    return {
      provider: "direct",
      embedUrl: parsed.toString(),
    };
  }

  return null;
}

/**
 * Resizes and compresses images client-side into WebP before uploading,
 * typically reducing phone photos from 3–6 MB down to 120–250 KB.
 */
export async function compressImageToWebP(
  file: File,
  maxWidth = MAX_IMAGE_WIDTH,
  quality = WEBP_QUALITY
): Promise<File> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select a valid image file.");
  }

  const bitmap = await createImageBitmap(file);
  const scale = bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const targetWidth = Math.round(bitmap.width * scale);
  const targetHeight = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Could not initialize image compression canvas.");
  }

  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", quality)
  );

  if (!blob) {
    throw new Error("Image compression failed.");
  }

  // Only replace if WebP actually saved bytes (rarely PNG icons are smaller)
  const finalBlob = blob.size < file.size ? blob : file;
  const ext = finalBlob === blob ? "webp" : file.name.split(".").pop() || "jpg";
  const baseName = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "photo";

  return new File([finalBlob], `${baseName}.${ext}`, {
    type: finalBlob.type || "image/webp",
  });
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

export async function uploadPortfolioMedia(
  file: File,
  folder: "projects" | "services"
): Promise<{ publicUrl: string; storagePath: string; fileSizeBytes: number; mediaType: "image" | "video" }> {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  let uploadFile = file;
  let mediaType: "image" | "video";

  if (file.type.startsWith("image/")) {
    mediaType = "image";
    uploadFile = await compressImageToWebP(file);
  } else if (file.type === "video/mp4" || file.type === "video/webm") {
    mediaType = "video";
    if (file.size > MAX_VIDEO_UPLOAD_BYTES) {
      throw new Error(
        `Video exceeds the ${formatBytes(MAX_VIDEO_UPLOAD_BYTES)} free-tier limit. Upload it to YouTube or Vimeo (Unlisted works too) and paste the link to save storage.`
      );
    }
  } else {
    throw new Error("Supported formats: JPG, PNG, WebP images, or MP4/WebM videos.");
  }

  const ext = uploadFile.name.split(".").pop()?.toLowerCase() || (mediaType === "image" ? "webp" : "mp4");
  const storagePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(storagePath, uploadFile, {
      cacheControl: "31536000", // 1 year immutable cache reduces repeat free-tier egress
      upsert: false,
      contentType: uploadFile.type,
    });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(storagePath);

  return {
    publicUrl: data.publicUrl,
    storagePath,
    fileSizeBytes: uploadFile.size,
    mediaType,
  };
}

export async function deleteStorageObject(storagePath?: string | null): Promise<void> {
  if (!supabase || !storagePath) return;
  await supabase.storage.from(MEDIA_BUCKET).remove([storagePath]);
}
