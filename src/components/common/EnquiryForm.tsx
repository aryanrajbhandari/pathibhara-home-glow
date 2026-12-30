import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { contentRepository, useBusinessSettings, useServices } from "@/services/contentRepository";
import { EnquirySubmissionResult } from "@/types/content";
import { cn } from "@/lib/utils";

const phoneRegex = /^(\+977[-\s]?)?(9[678]\d{8}|0\d{7,8})$/;

const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  phoneNumber: z
    .string()
    .trim()
    .refine(
      (value) => phoneRegex.test(value.replace(/[\s-]/g, "")),
      "Enter a valid Nepali mobile or landline number (e.g. +977 98XXXXXXXX)."
    ),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .optional()
    .or(z.literal("")),
  serviceInterestedIn: z
    .string()
    .trim()
    .min(1, "Please select a service."),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Please enter your project location.")
    .max(120, "Location must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief description of your project (at least 10 characters).")
    .max(1500, "Message must be 1,500 characters or fewer."),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  defaultService?: string;
  compact?: boolean;
  className?: string;
}

const inputBaseClass =
  "w-full border border-charcoal/20 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-stone/70 transition-colors focus:border-bronze focus:outline-none focus:ring-1 focus:ring-bronze rounded-none";

const labelBaseClass =
  "mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-charcoal/85";

/**
 * Validated enquiry form prepared for future Supabase integration.
 * Because the backend is not connected yet, it never fakes a successful submission;
 * instead, it validates inputs and presents an honest notice with a pre-filled WhatsApp handoff.
 */
const EnquiryForm = ({
  defaultService = "",
  compact = false,
  className,
}: EnquiryFormProps) => {
  const { data: services } = useServices();
  const { data: businessSettings } = useBusinessSettings();
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      email: "",
      serviceInterestedIn: defaultService,
      projectLocation: "",
      message: "",
    },
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    setSubmitting(true);
    try {
      const prepared = await contentRepository.submitEnquiry({
        fullName: values.fullName,
        phoneNumber: values.phoneNumber,
        email: values.email || undefined,
        serviceInterestedIn: values.serviceInterestedIn,
        projectLocation: values.projectLocation,
        message: values.message,
      });
      setResult(prepared);
      setCopied(false);
      if (prepared.submitted) {
        reset();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    const values = getValues();
    const summary = [
      `Name: ${values.fullName}`,
      `Phone: ${values.phoneNumber}`,
      values.email ? `Email: ${values.email}` : null,
      `Service: ${values.serviceInterestedIn}`,
      `Location: ${values.projectLocation}`,
      `Message: ${values.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={cn("bg-white border border-charcoal/10 p-6 sm:p-8 lg:p-10", className)}>
      <div className="mb-6">
        <p className="eyebrow mb-2">Project Enquiry</p>
        <h3 className="font-display text-2xl sm:text-[1.75rem] font-normal text-charcoal">
          Request a Consultation
        </h3>
        <p className="mt-2 text-sm text-stone leading-relaxed">
          Share a few details about your space and preferred contact number. We will respond directly or you can continue straight on WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className={cn("grid gap-5", compact ? "sm:grid-cols-1" : "sm:grid-cols-2")}>
          <div>
            <label htmlFor="enquiry-fullName" className={labelBaseClass}>
              Full Name <span className="text-bronze">*</span>
            </label>
            <input
              id="enquiry-fullName"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              className={cn(
                inputBaseClass,
                errors.fullName && "border-destructive focus:border-destructive focus:ring-destructive"
              )}
              aria-invalid={!!errors.fullName}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-destructive" role="alert">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-phoneNumber" className={labelBaseClass}>
              Phone Number <span className="text-bronze">*</span>
            </label>
            <input
              id="enquiry-phoneNumber"
              type="tel"
              autoComplete="tel"
              placeholder="+977 98X-XXXXXXX"
              className={cn(
                inputBaseClass,
                errors.phoneNumber && "border-destructive focus:border-destructive focus:ring-destructive"
              )}
              aria-invalid={!!errors.phoneNumber}
              {...register("phoneNumber")}
            />
            {errors.phoneNumber && (
              <p className="mt-1.5 text-xs text-destructive" role="alert">
                {errors.phoneNumber.message}
              </p>
            )}
          </div>
        </div>

        <div className={cn("grid gap-5", compact ? "sm:grid-cols-1" : "sm:grid-cols-2")}>
          <div>
            <label htmlFor="enquiry-email" className={labelBaseClass}>
              Email <span className="text-stone font-normal normal-case tracking-normal">(optional)</span>
            </label>
            <input
              id="enquiry-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={cn(
                inputBaseClass,
                errors.email && "border-destructive focus:border-destructive focus:ring-destructive"
              )}
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-destructive" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiry-service" className={labelBaseClass}>
              Service Interested In <span className="text-bronze">*</span>
            </label>
            <select
              id="enquiry-service"
              className={cn(
                inputBaseClass,
                "cursor-pointer",
                errors.serviceInterestedIn && "border-destructive focus:border-destructive focus:ring-destructive"
              )}
              aria-invalid={!!errors.serviceInterestedIn}
              {...register("serviceInterestedIn")}
            >
              <option value="">Select a service</option>
              {services.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="General Enquiry / Multiple Services">
                General Enquiry / Multiple Services
              </option>
            </select>
            {errors.serviceInterestedIn && (
              <p className="mt-1.5 text-xs text-destructive" role="alert">
                {errors.serviceInterestedIn.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-location" className={labelBaseClass}>
            Project Location <span className="text-bronze">*</span>
          </label>
          <input
            id="enquiry-location"
            type="text"
            placeholder="e.g. Itahari, Dharan, Biratnagar..."
            className={cn(
              inputBaseClass,
              errors.projectLocation && "border-destructive focus:border-destructive focus:ring-destructive"
            )}
            aria-invalid={!!errors.projectLocation}
            {...register("projectLocation")}
          />
          {errors.projectLocation && (
            <p className="mt-1.5 text-xs text-destructive" role="alert">
              {errors.projectLocation.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-message" className={labelBaseClass}>
            Message <span className="text-bronze">*</span>
          </label>
          <textarea
            id="enquiry-message"
            rows={4}
            placeholder="Tell us about your room, property type, approximate size, or timeline..."
            className={cn(
              inputBaseClass,
              "resize-y min-h-[112px]",
              errors.message && "border-destructive focus:border-destructive focus:ring-destructive"
            )}
            aria-invalid={!!errors.message}
            {...register("message")}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-destructive" role="alert">
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="pt-1 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex flex-1 items-center justify-center gap-2 bg-charcoal px-6 py-3.5 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-bronze disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-2"
          >
            {submitting ? "Sending…" : "Send Enquiry"}
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <a
            href={businessSettings.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-charcoal/25 px-5 py-3.5 text-sm font-medium text-charcoal transition-colors duration-300 hover:border-bronze hover:text-bronze"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </form>

      {result && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 border border-bronze/40 bg-ivory p-5"
        >
          <div className="flex items-start gap-3">
            {result.submitted ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-bronze" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-bronze" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-bronze-dark">
                {result.submitted
                  ? "Enquiry Submitted"
                  : "Could Not Save Online — Use WhatsApp"}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                {result.message}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-bronze px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-bronze-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>
                <a
                  href={businessSettings.phoneHref}
                  className="inline-flex items-center gap-2 border border-charcoal/25 bg-white px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-charcoal transition-colors hover:border-charcoal"
                >
                  <Phone className="h-4 w-4" />
                  Call {businessSettings.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-stone transition-colors hover:text-charcoal"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-bronze" />
                      Copied
                    </>
                  ) : (
                    "Copy details"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnquiryForm;
