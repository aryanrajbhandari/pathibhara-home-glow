import { BusinessSettings } from "@/types/content";

/**
 * Centralized business settings for Pathibhara Home Decoration and Engineering Workshop.
 * Contact number, hours, and social profiles are carried over from the existing repository
 * and flagged in the final report for owner verification.
 * No fabricated metrics, founding dates, employee counts, or awards are stored here.
 */
export const businessSettings: BusinessSettings = {
  name: "Pathibhara Home Decoration and Engineering Workshop",
  shortName: "Pathibhara",
  tagline: "Transforming Spaces. Creating Experiences.",
  description:
    "Thoughtful interior decoration and engineering solutions for residential and commercial spaces in Itahari, Sunsari, Nepal.",
  domain: "https://www.pathibharahome.com.np",
  city: "Itahari",
  district: "Sunsari",
  region: "Koshi Province",
  country: "Nepal",
  fullLocationLabel: "Itahari, Sunsari, Nepal",
  streetAddressPlaceholder: "P74G+64, Itahari, Koshi Province",
  plusCode: "7MR9P74G+64",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=26.705562,87.275312",
  mapsEmbedUrl: "https://maps.google.com/maps?q=26.705562,87.275312&z=16&output=embed",
  geo: {
    latitude: 26.705562,
    longitude: 87.275312,
  },
  phoneDisplay: "+977 981-1027478",
  phoneHref: "tel:+9779811027478",
  whatsappNumber: "9779811027478",
  whatsappHref: "https://wa.me/9779811027478",
  email: null, // Not confirmed in existing repository — do not fabricate.
  workingHours: "Sun – Fri: 9:00 AM – 6:00 PM",
  socials: [
    {
      id: "facebook",
      platform: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/profile.php?id=100077605627085",
      pendingConfirmation: true,
    },
    {
      id: "instagram",
      platform: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/pathibhara_homedecoration/",
      pendingConfirmation: true,
    },
    {
      id: "tiktok",
      platform: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@pathibharahomedecoration",
      pendingConfirmation: true,
    },
    {
      id: "whatsapp",
      platform: "whatsapp",
      label: "WhatsApp",
      url: "https://wa.me/9779811027478",
      pendingConfirmation: true,
    },
  ],
  showEmptyTestimonialsNotice: false,
  syPanelDealerNote:
    "The existing website states official SY Panel dealership status. Confirm current authorization details before publishing numeric claims.",
};

export const buildWhatsAppUrl = (message: string): string => {
  const encoded = encodeURIComponent(message);
  return `${businessSettings.whatsappHref}?text=${encoded}`;
};
