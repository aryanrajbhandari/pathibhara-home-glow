/**
 * Domain TypeScript interfaces shared across local seed data,
 * Supabase persistence, public UI, and the admin portal.
 */

export type AssetSource = "authentic" | "illustrative";
export type MediaType = "image" | "video";
export type VideoProvider = "youtube" | "vimeo" | "direct";

export interface ManagedImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  source: AssetSource;
  aspectRatio?: "16/9" | "4/3" | "3/2" | "4/5" | "1/1";
  objectPosition?: string;
  mediaType?: MediaType;
  thumbnailUrl?: string;
  storagePath?: string;
  fileSizeBytes?: number;
  externalProvider?: VideoProvider;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
  sortOrder: number;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortTitle?: string;
  summary: string;
  description: string[];
  highlights: string[];
  processSteps: Array<{
    title: string;
    detail: string;
  }>;
  idealFor: string[];
  image: ManagedImage;
  gallery?: ManagedImage[];
  categoryId: string;
  isFeatured: boolean;
  isPublished?: boolean;
  pendingConfirmation?: boolean;
  sortOrder: number;
}

export interface ProjectImage extends ManagedImage {
  projectId: string;
  isPrimary?: boolean;
  sortOrder: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  categoryLabel: string;
  summary: string;
  description: string[];
  location: string;
  scope: string[];
  materials?: string[];
  statusNote?: string;
  mediaSource: AssetSource;
  isPlaceholderDetails?: boolean;
  isFeatured: boolean;
  isPublished?: boolean;
  images: ProjectImage[];
  relatedServiceSlugs: string[];
  sortOrder: number;
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  projectType?: string;
  quote: string;
  rating?: number;
  verified: boolean;
  createdAt?: string;
}

export interface SocialLink {
  id: string;
  platform: "facebook" | "instagram" | "tiktok" | "whatsapp" | "youtube";
  label: string;
  url: string;
  pendingConfirmation?: boolean;
}

export interface BusinessSettings {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  domain: string;
  city: string;
  district: string;
  region: string;
  country: string;
  fullLocationLabel: string;
  streetAddressPlaceholder: string;
  plusCode?: string;
  mapsUrl?: string;
  mapsEmbedUrl?: string;
  geo?: {
    latitude: number;
    longitude: number;
  };
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappHref: string;
  email: string | null;
  workingHours: string;
  socials: SocialLink[];
  showEmptyTestimonialsNotice: boolean;
  syPanelDealerNote: string;
}

export type EnquiryStatus = "new" | "contacted" | "quoted" | "closed";

export interface EnquiryPayload {
  fullName: string;
  phoneNumber: string;
  email?: string;
  serviceInterestedIn: string;
  projectLocation: string;
  message: string;
}

export interface Enquiry extends EnquiryPayload {
  id: string;
  status: EnquiryStatus;
  createdAt: string;
  source: "website";
}

export interface EnquirySubmissionResult {
  mode: "supabase" | "backend-not-connected";
  submitted: boolean;
  message: string;
  whatsappUrl: string;
}
