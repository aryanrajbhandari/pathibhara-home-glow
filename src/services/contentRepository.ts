import { useQuery } from "@tanstack/react-query";
import { businessSettings, buildWhatsAppUrl } from "@/data/business";
import { projectCategories, serviceCategories } from "@/data/categories";
import { projects as seedProjects } from "@/data/projects";
import { services as seedServices } from "@/data/services";
import { testimonials as seedTestimonials } from "@/data/testimonials";
import { deleteStorageObject } from "@/lib/mediaOptimizer";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import {
  DEFAULT_ESTIMATOR_RATES,
  EstimatorRates,
  mergeEstimatorRates,
} from "@/types/estimator";
import {
  BusinessSettings,
  Category,
  Enquiry,
  EnquiryPayload,
  EnquiryStatus,
  EnquirySubmissionResult,
  MediaType,
  Project,
  ProjectImage,
  Service,
  Testimonial,
  VideoProvider,
} from "@/types/content";

// ---------------------------------------------------------------------------
// Row Mappers (snake_case DB rows -> camelCase domain models)
// ---------------------------------------------------------------------------

interface MediaRow {
  id: string;
  project_id: string;
  media_type: MediaType;
  url: string;
  thumbnail_url: string | null;
  alt: string;
  caption: string | null;
  source: "authentic" | "illustrative";
  storage_path: string | null;
  file_size_bytes: number | null;
  external_provider: VideoProvider | null;
  is_primary: boolean;
  sort_order: number;
}

interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  category_id: string;
  category_label: string;
  summary: string;
  description: string[] | null;
  location: string;
  scope: string[] | null;
  materials: string[] | null;
  status_note: string | null;
  media_source: "authentic" | "illustrative";
  related_service_slugs: string[] | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  project_media?: MediaRow[];
}

interface ServiceRow {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string[] | null;
  highlights: string[] | null;
  ideal_for: string[] | null;
  category_id: string | null;
  image_url: string;
  image_alt: string;
  image_source: "authentic" | "illustrative";
  storage_path: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

function mapMediaRow(row: MediaRow): ProjectImage {
  return {
    id: row.id,
    projectId: row.project_id,
    mediaType: row.media_type ?? "image",
    url: row.url,
    thumbnailUrl: row.thumbnail_url ?? undefined,
    alt: row.alt,
    caption: row.caption ?? undefined,
    source: row.source ?? "authentic",
    storagePath: row.storage_path ?? undefined,
    fileSizeBytes: Number(row.file_size_bytes ?? 0),
    externalProvider: row.external_provider ?? undefined,
    isPrimary: row.is_primary,
    sortOrder: row.sort_order ?? 0,
    aspectRatio: "4/3",
  };
}

function mapProjectRow(row: ProjectRow): Project {
  const media = (row.project_media ?? [])
    .map(mapMediaRow)
    .sort((a, b) => Number(Boolean(b.isPrimary)) - Number(Boolean(a.isPrimary)) || a.sortOrder - b.sortOrder);

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    categoryId: row.category_id,
    categoryLabel: row.category_label,
    summary: row.summary,
    description: row.description ?? [],
    location: row.location,
    scope: row.scope ?? [],
    materials: row.materials ?? [],
    statusNote: row.status_note ?? undefined,
    mediaSource: row.media_source ?? "authentic",
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    images: media,
    relatedServiceSlugs: row.related_service_slugs ?? [],
    sortOrder: row.sort_order ?? 0,
  };
}

function mapServiceRow(row: ServiceRow): Service {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    description: row.description ?? [],
    highlights: row.highlights ?? [],
    processSteps: [],
    idealFor: row.ideal_for ?? [],
    categoryId: row.category_id ?? "interiors",
    image: {
      id: `srv-img-${row.id}`,
      url: row.image_url,
      alt: row.image_alt,
      source: row.image_source ?? "illustrative",
      storagePath: row.storage_path ?? undefined,
      aspectRatio: "4/3",
    },
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    sortOrder: row.sort_order ?? 0,
  };
}

function formatEnquiryWhatsApp(payload: EnquiryPayload): string {
  const lines = [
    "Hello Pathibhara Home Decoration & Engineering Workshop,",
    "",
    `Name: ${payload.fullName.trim()}`,
    `Phone: ${payload.phoneNumber.trim()}`,
    payload.email?.trim() ? `Email: ${payload.email.trim()}` : null,
    `Service Interested In: ${payload.serviceInterestedIn.trim()}`,
    `Project Location: ${payload.projectLocation.trim()}`,
    "",
    "Message:",
    payload.message.trim(),
  ].filter((line): line is string => line !== null);

  return buildWhatsAppUrl(lines.join("\n"));
}

function mergeBySlug<T extends { slug: string }>(remote: T[], local: T[]): T[] {
  const remoteSlugs = new Set(remote.map((item) => item.slug));
  return [...remote, ...local.filter((item) => !remoteSlugs.has(item.slug))];
}

// ---------------------------------------------------------------------------
// Public Repository (local fallback + dynamic Supabase reads)
// ---------------------------------------------------------------------------

export const contentRepository = {
  getBusinessSettings(): BusinessSettings {
    return businessSettings;
  },

  getServiceCategories(): Category[] {
    return [...serviceCategories].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  getServices(): Service[] {
    return [...seedServices].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  getFeaturedServices(): Service[] {
    return this.getServices().filter((s) => s.isFeatured);
  },

  getServiceBySlug(slug: string): Service | undefined {
    return seedServices.find((s) => s.slug === slug);
  },

  getRelatedServices(currentSlug: string, limit = 3): Service[] {
    return this.getServices().filter((s) => s.slug !== currentSlug).slice(0, limit);
  },

  getProjectCategories(): Category[] {
    return [...projectCategories].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  getProjects(): Project[] {
    return [...seedProjects].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  getFeaturedProjects(): Project[] {
    return this.getProjects().filter((p) => p.isFeatured);
  },

  getProjectsByCategory(categoryId: string): Project[] {
    if (!categoryId || categoryId === "all") return this.getProjects();
    return this.getProjects().filter((p) => p.categoryId === categoryId);
  },

  getProjectBySlug(slug: string): Project | undefined {
    return seedProjects.find((p) => p.slug === slug);
  },

  getRelatedProjects(currentSlug: string, limit = 3): Project[] {
    const all = this.getProjects();
    const current = all.find((p) => p.slug === currentSlug);
    const others = all.filter((p) => p.slug !== currentSlug);
    if (!current) return others.slice(0, limit);
    const same = others.filter((p) => p.categoryId === current.categoryId);
    const diff = others.filter((p) => p.categoryId !== current.categoryId);
    return [...same, ...diff].slice(0, limit);
  },

  getVerifiedTestimonials(): Testimonial[] {
    return seedTestimonials.filter((t) => t.verified);
  },

  // --- Dynamic Supabase reads (safe fallback to local seed data) ---

  async fetchProjects(): Promise<Project[]> {
    if (!isSupabaseConfigured || !supabase) return this.getProjects();
    const { data, error } = await supabase
      .from("projects")
      .select("*, project_media(*)")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return this.getProjects();
    }
    return mergeBySlug((data as ProjectRow[]).map(mapProjectRow), this.getProjects());
  },

  async fetchServices(): Promise<Service[]> {
    if (!isSupabaseConfigured || !supabase) return this.getServices();
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return this.getServices();
    }
    return mergeBySlug((data as ServiceRow[]).map(mapServiceRow), this.getServices());
  },

  async fetchVerifiedTestimonials(): Promise<Testimonial[]> {
    if (!isSupabaseConfigured || !supabase) return this.getVerifiedTestimonials();
    const { data, error } = await supabase
      .from("testimonials")
      .select("id, client_name, location, project_type, quote, verified, created_at")
      .eq("verified", true)
      .order("created_at", { ascending: false });

    if (error || !data) return this.getVerifiedTestimonials();
    return data.map((row) => ({
      id: row.id,
      clientName: row.client_name,
      location: row.location,
      projectType: row.project_type ?? undefined,
      quote: row.quote,
      verified: Boolean(row.verified),
      createdAt: row.created_at,
    }));
  },

  async fetchBusinessSettings(): Promise<BusinessSettings> {
    if (!isSupabaseConfigured || !supabase) return businessSettings;
    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    if (error || !data) return businessSettings;
    const waDigits = String(data.whatsapp_number || businessSettings.whatsappNumber).replace(/\D/g, "");
    return {
      ...businessSettings,
      name: data.name || businessSettings.name,
      shortName: data.short_name || businessSettings.shortName,
      tagline: data.tagline || businessSettings.tagline,
      description: data.description || businessSettings.description,
      phoneDisplay: data.phone_display || businessSettings.phoneDisplay,
      phoneHref: `tel:${String(data.phone_display || businessSettings.phoneDisplay).replace(/[^+\d]/g, "")}`,
      whatsappNumber: waDigits,
      whatsappHref: `https://wa.me/${waDigits}`,
      email: data.email || null,
      fullLocationLabel: data.full_location_label || businessSettings.fullLocationLabel,
      streetAddressPlaceholder: data.street_address || businessSettings.streetAddressPlaceholder,
      workingHours: data.working_hours || businessSettings.workingHours,
    };
  },

  async fetchEstimatorRates(): Promise<EstimatorRates> {
    if (!isSupabaseConfigured || !supabase) {
      return mergeEstimatorRates(DEFAULT_ESTIMATOR_RATES);
    }
    const { data, error } = await supabase
      .from("business_settings")
      .select("estimator_rates")
      .eq("id", "default")
      .maybeSingle();

    if (error || !data?.estimator_rates) {
      return mergeEstimatorRates(DEFAULT_ESTIMATOR_RATES);
    }
    return mergeEstimatorRates(data.estimator_rates as Partial<EstimatorRates>);
  },

  /**
   * Inserts an enquiry directly into Supabase when configured and schema is live.
   * Honestly reports fallback WhatsApp mode if DB is unavailable.
   */
  async submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmissionResult> {
    const whatsappUrl = formatEnquiryWhatsApp(payload);

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from("enquiries").insert({
        full_name: payload.fullName.trim(),
        phone_number: payload.phoneNumber.trim(),
        email: payload.email?.trim() || null,
        service_interested_in: payload.serviceInterestedIn.trim(),
        project_location: payload.projectLocation.trim(),
        message: payload.message.trim(),
        status: "new",
        source: "website",
      });

      if (!error) {
        return {
          mode: "supabase",
          submitted: true,
          message:
            "Thank you — your enquiry has been saved securely. Our team will contact you using the number provided.",
          whatsappUrl,
        };
      }
    }

    return {
      mode: "backend-not-connected",
      submitted: false,
      message:
        "We could not save your enquiry to the database right now. Your details are validated — please send this enquiry directly via WhatsApp or phone so nothing is missed.",
      whatsappUrl,
    };
  },

  // -------------------------------------------------------------------------
  // Admin Auth & CRUD (protected server-side by Supabase RLS + is_admin())
  // -------------------------------------------------------------------------

  async checkIsAdmin(): Promise<boolean> {
    if (!supabase) return false;
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user?.id;
    if (!userId) return false;

    const { data, error } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", userId)
      .maybeSingle();

    return !error && Boolean(data?.user_id);
  },

  async adminFetchProjects(): Promise<Project[]> {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from("projects")
      .select("*, project_media(*)")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return ((data ?? []) as ProjectRow[]).map(mapProjectRow);
  },

  async upsertProject(input: {
    id?: string;
    slug: string;
    title: string;
    categoryId: string;
    categoryLabel: string;
    summary: string;
    description: string[];
    location: string;
    scope: string[];
    materials: string[];
    mediaSource: "authentic" | "illustrative";
    isFeatured: boolean;
    isPublished: boolean;
  }): Promise<string> {
    if (!supabase) throw new Error("Supabase not configured.");
    const row = {
      ...(input.id ? { id: input.id } : {}),
      slug: input.slug,
      title: input.title,
      category_id: input.categoryId,
      category_label: input.categoryLabel,
      summary: input.summary,
      description: input.description,
      location: input.location,
      scope: input.scope,
      materials: input.materials,
      media_source: input.mediaSource,
      is_featured: input.isFeatured,
      is_published: input.isPublished,
      updated_at: new Date().toISOString(),
    };
    const { data, error } = await supabase
      .from("projects")
      .upsert(row, { onConflict: "id" })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    return data.id;
  },

  async deleteProject(project: Project): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    // Purge associated storage objects first to protect free-tier space
    await Promise.all(
      project.images
        .filter((img) => Boolean(img.storagePath))
        .map((img) => deleteStorageObject(img.storagePath))
    );
    const { error } = await supabase.from("projects").delete().eq("id", project.id);
    if (error) throw new Error(error.message);
  },

  async addProjectMedia(input: {
    projectId: string;
    mediaType: MediaType;
    url: string;
    thumbnailUrl?: string;
    alt: string;
    caption?: string;
    source: "authentic" | "illustrative";
    storagePath?: string;
    fileSizeBytes?: number;
    externalProvider?: VideoProvider;
    isPrimary?: boolean;
  }): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    const { error } = await supabase.from("project_media").insert({
      project_id: input.projectId,
      media_type: input.mediaType,
      url: input.url,
      thumbnail_url: input.thumbnailUrl ?? null,
      alt: input.alt,
      caption: input.caption ?? null,
      source: input.source,
      storage_path: input.storagePath ?? null,
      file_size_bytes: input.fileSizeBytes ?? 0,
      external_provider: input.externalProvider ?? null,
      is_primary: Boolean(input.isPrimary),
    });
    if (error) throw new Error(error.message);
  },

  async deleteProjectMedia(media: ProjectImage): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    if (media.storagePath) {
      await deleteStorageObject(media.storagePath);
    }
    const { error } = await supabase.from("project_media").delete().eq("id", media.id);
    if (error) throw new Error(error.message);
  },

  async adminFetchServices(): Promise<Service[]> {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) throw new Error(error.message);
    return ((data ?? []) as ServiceRow[]).map(mapServiceRow);
  },

  async upsertService(input: {
    id?: string;
    slug: string;
    title: string;
    summary: string;
    description?: string[];
    highlights?: string[];
    idealFor?: string[];
    categoryId: string;
    imageUrl: string;
    imageAlt: string;
    imageSource?: "authentic" | "illustrative";
    storagePath?: string;
    isFeatured: boolean;
    isPublished: boolean;
  }): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    const { error } = await supabase.from("services").upsert(
      {
        ...(input.id ? { id: input.id } : {}),
        slug: input.slug,
        title: input.title,
        summary: input.summary,
        description: input.description ?? [],
        highlights: input.highlights ?? [],
        ideal_for: input.idealFor ?? [],
        category_id: input.categoryId,
        image_url: input.imageUrl,
        image_alt: input.imageAlt,
        image_source: input.imageSource ?? "authentic",
        storage_path: input.storagePath ?? null,
        is_featured: input.isFeatured,
        is_published: input.isPublished,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
    if (error) throw new Error(error.message);
  },

  async deleteService(service: Service): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    if (service.image.storagePath) {
      await deleteStorageObject(service.image.storagePath);
    }
    const { error } = await supabase.from("services").delete().eq("id", service.id);
    if (error) throw new Error(error.message);
  },

  async fetchEnquiries(): Promise<Enquiry[]> {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: row.id,
      fullName: row.full_name,
      phoneNumber: row.phone_number,
      email: row.email ?? undefined,
      serviceInterestedIn: row.service_interested_in,
      projectLocation: row.project_location,
      message: row.message,
      status: row.status as EnquiryStatus,
      source: "website",
      createdAt: row.created_at,
    }));
  },

  async updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    const { error } = await supabase.from("enquiries").update({ status }).eq("id", id);
    if (error) throw new Error(error.message);
  },

  async deleteEnquiry(id: string): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) throw new Error(error.message);
  },

  async adminFetchTestimonials(): Promise<Testimonial[]> {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []).map((row) => ({
      id: row.id,
      clientName: row.client_name,
      location: row.location,
      projectType: row.project_type ?? undefined,
      quote: row.quote,
      verified: Boolean(row.verified),
      createdAt: row.created_at,
    }));
  },

  async upsertTestimonial(input: {
    clientName: string;
    location: string;
    projectType?: string;
    quote: string;
    verified: boolean;
  }): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    const { error } = await supabase.from("testimonials").insert({
      client_name: input.clientName.trim(),
      location: input.location.trim(),
      project_type: input.projectType?.trim() || null,
      quote: input.quote.trim(),
      verified: input.verified,
    });
    if (error) throw new Error(error.message);
  },

  async toggleTestimonialVerified(id: string, verified: boolean): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    const { error } = await supabase
      .from("testimonials")
      .update({ verified })
      .eq("id", id);
    if (error) throw new Error(error.message);
  },

  async deleteTestimonial(id: string): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) throw new Error(error.message);
  },

  async updateBusinessSettings(input: {
    phoneDisplay: string;
    whatsappNumber: string;
    email: string;
    fullLocationLabel: string;
    streetAddress: string;
    workingHours: string;
  }): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    const { error } = await supabase.from("business_settings").upsert({
      id: "default",
      name: businessSettings.name,
      short_name: businessSettings.shortName,
      tagline: businessSettings.tagline,
      description: businessSettings.description,
      phone_display: input.phoneDisplay.trim(),
      whatsapp_number: input.whatsappNumber.replace(/\D/g, ""),
      email: input.email.trim() || null,
      full_location_label: input.fullLocationLabel.trim(),
      street_address: input.streetAddress.trim() || null,
      working_hours: input.workingHours.trim(),
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error(error.message);
  },

  async updateEstimatorRates(rates: EstimatorRates): Promise<void> {
    if (!supabase) throw new Error("Supabase not configured.");
    const { error } = await supabase
      .from("business_settings")
      .update({
        estimator_rates: rates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", "default");
    if (error) throw new Error(error.message);
  },

  async getStorageUsageBytes(): Promise<number> {
    if (!supabase) return 0;
    const { data, error } = await supabase
      .from("project_media")
      .select("file_size_bytes");
    if (error || !data) return 0;
    return data.reduce((sum, row) => sum + Number(row.file_size_bytes ?? 0), 0);
  },
};

// ---------------------------------------------------------------------------
// Reusable React Query Hooks (instant local initialData + live background sync)
// ---------------------------------------------------------------------------

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: () => contentRepository.fetchProjects(),
    initialData: () => contentRepository.getProjects(),
    initialDataUpdatedAt: 0,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });
}

export function useServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: () => contentRepository.fetchServices(),
    initialData: () => contentRepository.getServices(),
    initialDataUpdatedAt: 0,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });
}

export function useVerifiedTestimonials() {
  return useQuery({
    queryKey: ["testimonials", "verified"],
    queryFn: () => contentRepository.fetchVerifiedTestimonials(),
    initialData: () => contentRepository.getVerifiedTestimonials(),
    initialDataUpdatedAt: 0,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });
}

export function useBusinessSettings() {
  return useQuery({
    queryKey: ["business-settings"],
    queryFn: () => contentRepository.fetchBusinessSettings(),
    initialData: () => contentRepository.getBusinessSettings(),
    initialDataUpdatedAt: 0,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });
}

export function useEstimatorRates() {
  return useQuery({
    queryKey: ["estimator-rates"],
    queryFn: () => contentRepository.fetchEstimatorRates(),
    initialData: () => mergeEstimatorRates(DEFAULT_ESTIMATOR_RATES),
    initialDataUpdatedAt: 0,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });
}
