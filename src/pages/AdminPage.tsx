import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Film,
  HardDrive,
  ImagePlus,
  LogOut,
  MessageCircle,
  Plus,
  ShieldAlert,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import SEO from "@/components/SEO";
import BrandMark from "@/components/common/BrandMark";
import {
  FREE_TIER_STORAGE_BYTES,
  MAX_VIDEO_UPLOAD_BYTES,
  deleteStorageObject,
  formatBytes,
  parseVideoUrl,
  slugify,
  uploadPortfolioMedia,
} from "@/lib/mediaOptimizer";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { contentRepository } from "@/services/contentRepository";
import { buildWhatsAppUrl } from "@/data/business";
import { Enquiry, EnquiryStatus, Project, Service, Testimonial } from "@/types/content";
import {
  DEFAULT_ESTIMATOR_RATES,
  EstimatorRates,
  mergeEstimatorRates,
} from "@/types/estimator";
import EstimatorRatesEditor from "@/components/cost-estimator/EstimatorRatesEditor";
import { cn } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";

type AdminTab = "projects" | "services" | "enquiries" | "estimator" | "settings";

const inputClass =
  "w-full border border-charcoal/20 bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-stone/70 focus:border-bronze focus:outline-none focus:ring-1 focus:ring-bronze";
const labelClass =
  "mb-1 block text-[0.7rem] font-medium uppercase tracking-[0.12em] text-stone";
const btnPrimary =
  "inline-flex items-center justify-center gap-2 bg-charcoal px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-bronze disabled:opacity-50";
const btnGhost =
  "inline-flex items-center justify-center gap-1.5 border border-charcoal/20 bg-white px-3 py-2 text-xs font-medium text-charcoal transition-colors hover:border-bronze hover:text-bronze disabled:opacity-50";

const AdminPage = () => {
  const queryClient = useQueryClient();

  // Auth state
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  // Dashboard state
  const [tab, setTab] = useState<AdminTab>("projects");
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [storageUsed, setStorageUsed] = useState(0);

  // Project form
  const [editingProjectId, setEditingProjectId] = useState<string | undefined>();
  const [pTitle, setPTitle] = useState("");
  const [pCategory, setPCategory] = useState("residential");
  const [pLocation, setPLocation] = useState("Itahari, Sunsari, Nepal");
  const [pSummary, setPSummary] = useState("");
  const [pScope, setPScope] = useState("");
  const [pFeatured, setPFeatured] = useState(true);
  const [pPublished, setPPublished] = useState(true);

  // Media upload state
  const [mediaProjectId, setMediaProjectId] = useState("");
  const [mediaAlt, setMediaAlt] = useState("");
  const [mediaSource, setMediaSource] = useState<"authentic" | "illustrative">("authentic");
  const [videoUrl, setVideoUrl] = useState("");

  // Service form
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [sTitle, setSTitle] = useState("");
  const [sCategory, setSCategory] = useState("interiors");
  const [sSummary, setSSummary] = useState("");
  const [sDescription, setSDescription] = useState("");
  const [sHighlights, setSHighlights] = useState("");
  const [sIdealFor, setSIdealFor] = useState("");
  const [sFile, setSFile] = useState<File | null>(null);
  const [sFeatured, setSFeatured] = useState(true);
  const [sPublished, setSPublished] = useState(true);

  // Settings & Testimonial form
  const [cfgPhone, setCfgPhone] = useState("");
  const [cfgWhatsapp, setCfgWhatsapp] = useState("");
  const [cfgEmail, setCfgEmail] = useState("");
  const [cfgLocation, setCfgLocation] = useState("");
  const [cfgAddress, setCfgAddress] = useState("");
  const [cfgHours, setCfgHours] = useState("");

  const [tName, setTName] = useState("");
  const [tLoc, setTLoc] = useState("");
  const [tType, setTType] = useState("");
  const [tQuote, setTQuote] = useState("");

  // Estimator rates
  const [estimatorRates, setEstimatorRates] = useState<EstimatorRates>(() =>
    mergeEstimatorRates(DEFAULT_ESTIMATOR_RATES)
  );

  const notify = (type: "ok" | "err", text: string) => setNotice({ type, text });

  const loadDashboard = useCallback(async () => {
    try {
      const [p, s, e, t, bytes, cfg, rates] = await Promise.all([
        contentRepository.adminFetchProjects(),
        contentRepository.adminFetchServices(),
        contentRepository.fetchEnquiries(),
        contentRepository.adminFetchTestimonials(),
        contentRepository.getStorageUsageBytes(),
        contentRepository.fetchBusinessSettings(),
        contentRepository.fetchEstimatorRates(),
      ]);
      setProjects(p);
      setServices(s);
      setEnquiries(e);
      setTestimonials(t);
      setStorageUsed(bytes);
      setMediaProjectId((prev) => prev || p[0]?.id || "");
      setCfgPhone(cfg.phoneDisplay);
      setCfgWhatsapp(cfg.whatsappNumber);
      setCfgEmail(cfg.email ?? "");
      setCfgLocation(cfg.fullLocationLabel);
      setCfgAddress(cfg.streetAddressPlaceholder);
      setCfgHours(cfg.workingHours);
      setEstimatorRates(rates);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Failed to load admin data. Run supabase/schema.sql first.");
    }
  }, []);

  const refreshPublicCache = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    queryClient.invalidateQueries({ queryKey: ["services"] });
    queryClient.invalidateQueries({ queryKey: ["testimonials"] });
    queryClient.invalidateQueries({ queryKey: ["business-settings"] });
    queryClient.invalidateQueries({ queryKey: ["estimator-rates"] });
  }, [queryClient]);

  useEffect(() => {
    let active = true;
    const verify = async () => {
      if (!isSupabaseConfigured || !supabase) {
        if (active) setAuthLoading(false);
        return;
      }
      const allowed = await contentRepository.checkIsAdmin();
      if (!active) return;
      setIsAdmin(allowed);
      setAuthLoading(false);
      if (allowed) {
        await loadDashboard();
      }
    };
    verify();
    return () => {
      active = false;
    };
  }, [loadDashboard]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSigningIn(true);
    setAuthError(null);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setAuthError(error.message);
      setSigningIn(false);
      return;
    }
    const allowed = await contentRepository.checkIsAdmin();
    if (!allowed) {
      await supabase.auth.signOut();
      setAuthError("Access denied. This account is not listed in admin_users.");
      setSigningIn(false);
      return;
    }
    setIsAdmin(true);
    setSigningIn(false);
    await loadDashboard();
  };

  const handleLogout = async () => {
    await supabase?.auth.signOut();
    setIsAdmin(false);
    setPassword("");
  };

  const resetProjectForm = () => {
    setEditingProjectId(undefined);
    setPTitle("");
    setPCategory("residential");
    setPLocation("Itahari, Sunsari, Nepal");
    setPSummary("");
    setPScope("");
    setPFeatured(true);
    setPPublished(true);
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!pTitle.trim() || !pSummary.trim()) return;
    setBusy(true);
    setNotice(null);
    try {
      const catLabel =
        contentRepository.getProjectCategories().find((c) => c.id === pCategory)?.name ??
        "Residential";
      const id = await contentRepository.upsertProject({
        id: editingProjectId,
        slug: slugify(pTitle),
        title: pTitle.trim(),
        categoryId: pCategory,
        categoryLabel: catLabel,
        summary: pSummary.trim(),
        description: [pSummary.trim()],
        location: pLocation.trim() || "Itahari, Sunsari, Nepal",
        scope: pScope.split(",").map((s) => s.trim()).filter(Boolean),
        materials: [],
        mediaSource,
        isFeatured: pFeatured,
        isPublished: pPublished,
      });
      setMediaProjectId(id);
      resetProjectForm();
      await loadDashboard();
      refreshPublicCache();
      notify("ok", "Project saved.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save project.");
    } finally {
      setBusy(false);
    }
  };

  const handleFileUpload = async (file: File | undefined) => {
    if (!file || !mediaProjectId) return;
    setBusy(true);
    setNotice(null);
    try {
      const uploaded = await uploadPortfolioMedia(file, "projects");
      const target = projects.find((p) => p.id === mediaProjectId);
      await contentRepository.addProjectMedia({
        projectId: mediaProjectId,
        mediaType: uploaded.mediaType,
        url: uploaded.publicUrl,
        alt: mediaAlt.trim() || target?.title || "Project media",
        source: mediaSource,
        storagePath: uploaded.storagePath,
        fileSizeBytes: uploaded.fileSizeBytes,
        externalProvider: uploaded.mediaType === "video" ? "direct" : undefined,
        isPrimary: (target?.images.length ?? 0) === 0,
      });
      setMediaAlt("");
      await loadDashboard();
      refreshPublicCache();
      notify(
        "ok",
        uploaded.mediaType === "image"
          ? `Photo compressed to WebP (${formatBytes(uploaded.fileSizeBytes)}) and uploaded.`
          : `Video uploaded (${formatBytes(uploaded.fileSizeBytes)}).`
      );
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleAddExternalVideo = async (e: FormEvent) => {
    e.preventDefault();
    if (!mediaProjectId) return;
    const parsed = parseVideoUrl(videoUrl);
    if (!parsed) {
      notify("err", "Enter a valid YouTube, Vimeo, or direct https:// .mp4/.webm URL.");
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const target = projects.find((p) => p.id === mediaProjectId);
      await contentRepository.addProjectMedia({
        projectId: mediaProjectId,
        mediaType: "video",
        url: parsed.embedUrl,
        thumbnailUrl: parsed.thumbnailUrl,
        alt: mediaAlt.trim() || `${target?.title || "Project"} video`,
        source: mediaSource,
        fileSizeBytes: 0,
        externalProvider: parsed.provider,
        isPrimary: (target?.images.length ?? 0) === 0,
      });
      setVideoUrl("");
      setMediaAlt("");
      await loadDashboard();
      refreshPublicCache();
      notify("ok", "External video linked — 0 bytes of Supabase storage used.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not attach video.");
    } finally {
      setBusy(false);
    }
  };

  const resetServiceForm = () => {
    setEditingService(null);
    setSTitle("");
    setSCategory("interiors");
    setSSummary("");
    setSDescription("");
    setSHighlights("");
    setSIdealFor("");
    setSFile(null);
    setSFeatured(true);
    setSPublished(true);
  };

  const handleSaveService = async (e: FormEvent) => {
    e.preventDefault();
    if (!sTitle.trim() || !sSummary.trim()) {
      notify("err", "Title and summary are required.");
      return;
    }
    if (!editingService && !sFile) {
      notify("err", "Please select a cover image for a new service.");
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      let imageUrl = editingService?.image.url ?? "";
      let storagePath = editingService?.image.storagePath;
      let savedSizeNote = "";

      if (sFile) {
        const uploaded = await uploadPortfolioMedia(sFile, "services");
        if (editingService?.image.storagePath) {
          await deleteStorageObject(editingService.image.storagePath);
        }
        imageUrl = uploaded.publicUrl;
        storagePath = uploaded.storagePath;
        savedSizeNote = ` (image compressed to ${formatBytes(uploaded.fileSizeBytes)})`;
      }

      const splitLines = (value: string) =>
        value
          .split(/\n|,/)
          .map((item) => item.trim())
          .filter(Boolean);

      await contentRepository.upsertService({
        id: editingService?.id,
        slug: editingService ? editingService.slug : slugify(sTitle),
        title: sTitle.trim(),
        summary: sSummary.trim(),
        description: sDescription
          .split(/\n+/)
          .map((p) => p.trim())
          .filter(Boolean),
        highlights: sHighlights
          .split(/\n+/)
          .map((h) => h.trim())
          .filter(Boolean),
        idealFor: splitLines(sIdealFor),
        categoryId: sCategory,
        imageUrl,
        imageAlt: sTitle.trim(),
        imageSource: editingService?.image.source ?? "authentic",
        storagePath,
        isFeatured: sFeatured,
        isPublished: sPublished,
      });

      const wasEdit = Boolean(editingService);
      resetServiceForm();
      await loadDashboard();
      refreshPublicCache();
      notify("ok", `${wasEdit ? "Service updated" : "Service created"}${savedSizeNote}.`);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save service.");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await contentRepository.updateBusinessSettings({
        phoneDisplay: cfgPhone,
        whatsappNumber: cfgWhatsapp,
        email: cfgEmail,
        fullLocationLabel: cfgLocation,
        streetAddress: cfgAddress,
        workingHours: cfgHours,
      });
      refreshPublicCache();
      notify("ok", "Business settings updated.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveEstimatorRates = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await contentRepository.updateEstimatorRates(estimatorRates);
      refreshPublicCache();
      notify("ok", "Cost estimator unit prices saved.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save estimator prices. Ensure supabase/schema.sql is updated.");
    } finally {
      setBusy(false);
    }
  };

  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    if (!tName.trim() || !tQuote.trim()) return;
    setBusy(true);
    try {
      await contentRepository.upsertTestimonial({
        clientName: tName,
        location: tLoc || "Itahari",
        projectType: tType,
        quote: tQuote,
        verified: true,
      });
      setTName("");
      setTLoc("");
      setTType("");
      setTQuote("");
      await loadDashboard();
      refreshPublicCache();
      notify("ok", "Verified testimonial published.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Could not save testimonial.");
    } finally {
      setBusy(false);
    }
  };

  // --- Unconfigured or Loading ---
  if (authLoading) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center text-sm text-stone">
        Verifying admin access…
      </div>
    );
  }

  // --- Auth Gate (no signup link, zero data exposed) ---
  if (!isAdmin) {
    return (
      <>
        <SEO title="Admin Sign In" description="Restricted admin portal." noIndex />
        <div className="min-h-screen bg-ivory flex items-center justify-center px-5 py-12">
          <div className="w-full max-w-md border border-charcoal/15 bg-white p-8 sm:p-10">
            <BrandMark />
            <h1 className="mt-8 font-display text-3xl font-normal text-charcoal">
              Admin Sign In
            </h1>
            <p className="mt-2 text-sm text-stone">
              Authorized administrators only. Public registration is disabled.
            </p>

            {!isSupabaseConfigured ? (
              <div className="mt-6 border border-bronze/40 bg-ivory p-4 text-xs text-charcoal">
                Configure <code>VITE_SUPABASE_URL</code> and{" "}
                <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> in <code>.env.local</code> first.
              </div>
            ) : (
              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="admin-email" className={labelClass}>Email</label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="admin-password" className={labelClass}>Password</label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClass}
                  />
                </div>
                {authError && (
                  <p className="flex items-start gap-2 text-xs text-destructive" role="alert">
                    <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                    {authError}
                  </p>
                )}
                <button type="submit" disabled={signingIn} className={cn(btnPrimary, "w-full py-3")}>
                  {signingIn ? "Signing in…" : "Sign In"}
                </button>
              </form>
            )}
          </div>
        </div>
      </>
    );
  }

  const storagePercent = Math.min(100, (storageUsed / FREE_TIER_STORAGE_BYTES) * 100);
  const newEnquiryCount = enquiries.filter((e) => e.status === "new").length;
  const totalMediaCount = projects.reduce((sum, p) => sum + p.images.length, 0);

  return (
    <>
      <SEO title="Admin Dashboard" description="Pathibhara admin workspace." noIndex />
      <div className="min-h-screen bg-ivory text-charcoal">
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-charcoal/10 bg-white/95 backdrop-blur-sm">
          <div className="container flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandMark compact />
              <span className="border-l border-charcoal/15 pl-3 text-xs font-medium uppercase tracking-[0.14em] text-bronze">
                Admin Studio
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a href="/" target="_blank" rel="noopener noreferrer" className={btnGhost}>
                View Site
              </a>
              <button type="button" onClick={handleLogout} className={btnGhost}>
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </div>
        </header>

        <main className="container py-8 space-y-6">
          {/* Metrics + Free Tier Storage Meter */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border border-charcoal/10 bg-white p-5">
              <p className={labelClass}>Projects</p>
              <p className="font-display text-3xl text-charcoal">{projects.length}</p>
            </div>
            <div className="border border-charcoal/10 bg-white p-5">
              <p className={labelClass}>Media Items</p>
              <p className="font-display text-3xl text-charcoal">{totalMediaCount}</p>
            </div>
            <div className="border border-charcoal/10 bg-white p-5">
              <p className={labelClass}>New Enquiries</p>
              <p className="font-display text-3xl text-bronze">{newEnquiryCount}</p>
            </div>
            <div className="border border-charcoal/10 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className={labelClass}>Free Tier Storage</p>
                <HardDrive className="h-4 w-4 text-bronze" />
              </div>
              <p className="text-sm font-medium text-charcoal mt-1">
                {formatBytes(storageUsed)} / 1 GB
              </p>
              <div className="mt-2 h-1.5 w-full bg-beige overflow-hidden">
                <div
                  className={cn("h-full transition-all", storagePercent > 80 ? "bg-destructive" : "bg-bronze")}
                  style={{ width: `${Math.max(storagePercent, storageUsed > 0 ? 1.5 : 0)}%` }}
                />
              </div>
            </div>
          </div>

          {notice && (
            <div
              role="status"
              className={cn(
                "flex items-center justify-between border px-4 py-3 text-sm",
                notice.type === "ok"
                  ? "border-bronze/40 bg-white text-charcoal"
                  : "border-destructive/40 bg-destructive/5 text-destructive"
              )}
            >
              <span className="flex items-center gap-2">
                {notice.type === "ok" ? (
                  <CheckCircle2 className="h-4 w-4 text-bronze" />
                ) : (
                  <ShieldAlert className="h-4 w-4" />
                )}
                {notice.text}
              </span>
              <button type="button" onClick={() => setNotice(null)} className="text-xs underline">
                Dismiss
              </button>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-charcoal/10 pb-3">
            {(
              [
                ["projects", "Projects & Media"],
                ["services", "Services"],
                ["enquiries", `Enquiries (${newEnquiryCount})`],
                ["estimator", "Estimator Prices"],
                ["settings", "Settings & Reviews"],
              ] as Array<[AdminTab, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  "px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors",
                  tab === key
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-charcoal/15 bg-white text-stone hover:text-charcoal"
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {/* ---------------- PROJECTS & MEDIA ---------------- */}
          {tab === "projects" && (
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              {/* Left: Create/Edit Project + Upload Photo/Video */}
              <div className="lg:col-span-5 space-y-6">
                <form onSubmit={handleSaveProject} className="border border-charcoal/10 bg-white p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl">{editingProjectId ? "Edit Project" : "New Project"}</h2>
                    {editingProjectId && (
                      <button type="button" onClick={resetProjectForm} className="text-xs underline text-stone">
                        Cancel
                      </button>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>Title *</label>
                    <input className={inputClass} value={pTitle} onChange={(e) => setPTitle(e.target.value)} required />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Category</label>
                      <select className={inputClass} value={pCategory} onChange={(e) => setPCategory(e.target.value)}>
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="renovation">Renovation &amp; Interiors</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Location</label>
                      <input className={inputClass} value={pLocation} onChange={(e) => setPLocation(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Summary *</label>
                    <textarea className={inputClass} rows={3} value={pSummary} onChange={(e) => setPSummary(e.target.value)} required />
                  </div>
                  <div>
                    <label className={labelClass}>Scope items (comma-separated)</label>
                    <input className={inputClass} placeholder="False ceiling, LED cove, Wall panel" value={pScope} onChange={(e) => setPScope(e.target.value)} />
                  </div>
                  <div className="flex flex-wrap gap-5 text-xs text-charcoal">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={pFeatured} onChange={(e) => setPFeatured(e.target.checked)} />
                      Featured on homepage
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={pPublished} onChange={(e) => setPPublished(e.target.checked)} />
                      Published
                    </label>
                  </div>
                  <button type="submit" disabled={busy} className={cn(btnPrimary, "w-full")}>
                    <Plus className="h-4 w-4" />
                    {editingProjectId ? "Update Project" : "Create Project"}
                  </button>
                </form>

                {/* Media Uploader (Compressed WebP + Zero-Storage Video Links) */}
                <div className="border border-charcoal/10 bg-white p-6 space-y-4">
                  <h2 className="font-display text-2xl">Add Photo or Video</h2>
                  <p className="text-xs leading-relaxed text-stone">
                    Photos auto-compress to WebP (saves ~90% space). For videos, paste a{" "}
                    <strong>YouTube or Vimeo link</strong> to use <strong>0 MB</strong> of free storage. Direct video uploads are capped at{" "}
                    {formatBytes(MAX_VIDEO_UPLOAD_BYTES)}.
                  </p>
                  <div>
                    <label className={labelClass}>Assign to Project</label>
                    <select className={inputClass} value={mediaProjectId} onChange={(e) => setMediaProjectId(e.target.value)}>
                      <option value="">Select a project…</option>
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>{p.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Alt / Caption</label>
                      <input className={inputClass} value={mediaAlt} onChange={(e) => setMediaAlt(e.target.value)} placeholder="Ceiling LED finish" />
                    </div>
                    <div>
                      <label className={labelClass}>Source Label</label>
                      <select className={inputClass} value={mediaSource} onChange={(e) => setMediaSource(e.target.value as "authentic" | "illustrative")}>
                        <option value="authentic">Authentic Site Photo</option>
                        <option value="illustrative">Illustrative</option>
                      </select>
                    </div>
                  </div>

                  <label className={cn(btnPrimary, "w-full cursor-pointer", (!mediaProjectId || busy) && "opacity-50 pointer-events-none")}>
                    <ImagePlus className="h-4 w-4" />
                    Upload Photo / Video (≤ 20 MB)
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                      className="sr-only"
                      disabled={!mediaProjectId || busy}
                      onChange={(e) => {
                        handleFileUpload(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>

                  <form onSubmit={handleAddExternalVideo} className="border-t border-charcoal/10 pt-4 space-y-2.5">
                    <label className={labelClass}>Or Link YouTube / Vimeo Video (0 MB)</label>
                    <div className="flex gap-2">
                      <input
                        className={inputClass}
                        placeholder="https://youtu.be/..."
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                      />
                      <button type="submit" disabled={!mediaProjectId || busy} className={btnGhost}>
                        <Film className="h-4 w-4" />
                        Link
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Right: Project & Media List */}
              <div className="lg:col-span-7 space-y-4">
                {projects.length === 0 ? (
                  <div className="border border-dashed border-charcoal/20 bg-white p-10 text-center text-sm text-stone">
                    No projects in Supabase yet. Create your first project on the left — the public site continues displaying the local portfolio until you publish here.
                  </div>
                ) : (
                  projects.map((project) => (
                    <div key={project.id} className="border border-charcoal/10 bg-white p-5 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[0.65rem] uppercase tracking-[0.14em] text-bronze">
                            {project.categoryLabel} · {project.isPublished ? "Published" : "Draft"}
                            {project.isFeatured ? " · Featured" : ""}
                          </p>
                          <h3 className="font-display text-2xl text-charcoal">{project.title}</h3>
                          <p className="mt-1 text-xs text-stone">{project.summary}</p>
                        </div>
                        <div className="flex shrink-0 gap-2">
                          <button
                            type="button"
                            className={btnGhost}
                            onClick={() => {
                              setEditingProjectId(project.id);
                              setPTitle(project.title);
                              setPCategory(project.categoryId);
                              setPLocation(project.location);
                              setPSummary(project.summary);
                              setPScope(project.scope.join(", "));
                              setPFeatured(project.isFeatured);
                              setPPublished(project.isPublished ?? true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${project.title}`}
                            className={cn(btnGhost, "hover:border-destructive hover:text-destructive")}
                            onClick={async () => {
                              if (!confirm(`Delete "${project.title}" and all its uploaded files?`)) return;
                              await contentRepository.deleteProject(project);
                              await loadDashboard();
                              refreshPublicCache();
                              notify("ok", "Project and associated media deleted.");
                            }}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {project.images.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-charcoal/10">
                          {project.images.map((item) => (
                            <div key={item.id} className="group relative border border-charcoal/10 bg-beige/40">
                              {item.mediaType === "video" ? (
                                <div className="aspect-[4/3] flex flex-col items-center justify-center bg-charcoal text-ivory p-2 text-center">
                                  <Film className="h-5 w-5 text-bronze-light mb-1" />
                                  <span className="text-[0.65rem] uppercase tracking-[0.1em]">
                                    {item.externalProvider || "video"}
                                  </span>
                                </div>
                              ) : (
                                <img src={item.url} alt={item.alt} className="aspect-[4/3] w-full object-cover" />
                              )}
                              <div className="flex items-center justify-between px-2 py-1 text-[0.65rem] text-stone">
                                <span>{item.fileSizeBytes ? formatBytes(item.fileSizeBytes) : "0 B"}</span>
                                <button
                                  type="button"
                                  aria-label="Delete media"
                                  className="text-destructive hover:underline"
                                  onClick={async () => {
                                    await contentRepository.deleteProjectMedia(item);
                                    await loadDashboard();
                                    refreshPublicCache();
                                  }}
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ---------------- SERVICES ---------------- */}
          {tab === "services" && (
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              <form onSubmit={handleSaveService} className="lg:col-span-5 border border-charcoal/10 bg-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl">
                    {editingService ? "Edit Service" : "Add Service"}
                  </h2>
                  {editingService && (
                    <button type="button" onClick={resetServiceForm} className="text-xs underline text-stone">
                      Cancel
                    </button>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Title *</label>
                  <input className={inputClass} value={sTitle} onChange={(e) => setSTitle(e.target.value)} required />
                </div>
                <div>
                  <label className={labelClass}>Category</label>
                  <select className={inputClass} value={sCategory} onChange={(e) => setSCategory(e.target.value)}>
                    <option value="interiors">Interior Solutions</option>
                    <option value="panels">Panel &amp; Ceiling Systems</option>
                    <option value="engineering">Engineering &amp; Workshop</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Summary *</label>
                  <textarea className={inputClass} rows={2} value={sSummary} onChange={(e) => setSSummary(e.target.value)} required />
                </div>
                <div>
                  <label className={labelClass}>Full Description (one paragraph per line)</label>
                  <textarea className={inputClass} rows={3} value={sDescription} onChange={(e) => setSDescription(e.target.value)} placeholder="Detailed overview shown on the service page…" />
                </div>
                <div>
                  <label className={labelClass}>Highlights (one per line)</label>
                  <textarea className={inputClass} rows={2} value={sHighlights} onChange={(e) => setSHighlights(e.target.value)} placeholder="Concealed LED lighting&#10;Clean corner trims" />
                </div>
                <div>
                  <label className={labelClass}>Ideal For (comma-separated)</label>
                  <input className={inputClass} value={sIdealFor} onChange={(e) => setSIdealFor(e.target.value)} placeholder="Living rooms, Bedrooms, Offices" />
                </div>
                <div>
                  <label className={labelClass}>
                    Cover Image (auto-compressed WebP) {editingService ? "(optional — leave blank to keep current)" : "*"}
                  </label>
                  <input type="file" accept="image/jpeg,image/png,image/webp" className="text-xs" onChange={(e) => setSFile(e.target.files?.[0] ?? null)} />
                </div>
                <div className="flex flex-wrap gap-5 text-xs">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={sFeatured} onChange={(e) => setSFeatured(e.target.checked)} />
                    Featured on homepage
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={sPublished} onChange={(e) => setSPublished(e.target.checked)} />
                    Published
                  </label>
                </div>
                <button type="submit" disabled={busy} className={cn(btnPrimary, "w-full")}>
                  <Upload className="h-4 w-4" />
                  {editingService ? "Update Service" : "Save Service"}
                </button>
              </form>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {services.length === 0 ? (
                  <div className="sm:col-span-2 border border-dashed border-charcoal/20 bg-white p-10 text-center text-sm text-stone">
                    No services stored in Supabase yet. Add services here to override the default catalog.
                  </div>
                ) : (
                  services.map((srv) => (
                    <div key={srv.id} className="border border-charcoal/10 bg-white overflow-hidden">
                      <img src={srv.image.url} alt={srv.image.alt} className="aspect-[16/10] w-full object-cover" />
                      <div className="p-4 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[0.65rem] uppercase tracking-[0.12em] text-bronze">
                            {srv.isPublished === false ? "Draft" : "Published"}
                            {srv.isFeatured ? " · Featured" : ""}
                          </p>
                          <h3 className="font-display text-xl text-charcoal">{srv.title}</h3>
                          <p className="mt-1 text-xs text-stone line-clamp-2">{srv.summary}</p>
                        </div>
                        <div className="flex shrink-0 gap-2">
                          <button
                            type="button"
                            className={btnGhost}
                            onClick={() => {
                              setEditingService(srv);
                              setSTitle(srv.title);
                              setSCategory(srv.categoryId);
                              setSSummary(srv.summary);
                              setSDescription(srv.description.join("\n"));
                              setSHighlights(srv.highlights.join("\n"));
                              setSIdealFor(srv.idealFor.join(", "));
                              setSFile(null);
                              setSFeatured(srv.isFeatured);
                              setSPublished(srv.isPublished ?? true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${srv.title}`}
                            className={cn(btnGhost, "hover:border-destructive hover:text-destructive")}
                            onClick={async () => {
                              if (!confirm(`Delete "${srv.title}"?`)) return;
                              await contentRepository.deleteService(srv);
                              if (editingService?.id === srv.id) resetServiceForm();
                              await loadDashboard();
                              refreshPublicCache();
                              notify("ok", "Service deleted.");
                            }}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ---------------- ENQUIRIES ---------------- */}
          {tab === "enquiries" && (
            <div className="space-y-4">
              {enquiries.length === 0 ? (
                <div className="border border-dashed border-charcoal/20 bg-white p-10 text-center text-sm text-stone">
                  No website enquiries received yet.
                </div>
              ) : (
                enquiries.map((item) => (
                  <div key={item.id} className="border border-charcoal/10 bg-white p-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-medium uppercase tracking-[0.12em] text-bronze">{item.serviceInterestedIn}</span>
                        <span className="text-stone">· {item.projectLocation}</span>
                        <span className="text-stone">· {new Date(item.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h3 className="font-display text-2xl text-charcoal">{item.fullName}</h3>
                      <p className="text-sm text-charcoal/80">
                        <a href={`tel:${item.phoneNumber}`} className="underline">{item.phoneNumber}</a>
                        {item.email ? ` · ${item.email}` : ""}
                      </p>
                      <p className="text-sm text-stone max-w-2xl">{item.message}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        className={cn(inputClass, "w-auto py-2 text-xs")}
                        value={item.status}
                        onChange={async (e) => {
                          await contentRepository.updateEnquiryStatus(item.id, e.target.value as EnquiryStatus);
                          await loadDashboard();
                        }}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="quoted">Quoted</option>
                        <option value="closed">Closed</option>
                      </select>
                      <a
                        href={buildWhatsAppUrl(`Hello ${item.fullName}, thank you for contacting Pathibhara regarding ${item.serviceInterestedIn}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={btnGhost}
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                      <button
                        type="button"
                        aria-label="Delete enquiry"
                        className={cn(btnGhost, "hover:text-destructive")}
                        onClick={async () => {
                          if (!confirm("Delete this enquiry?")) return;
                          await contentRepository.deleteEnquiry(item.id);
                          await loadDashboard();
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ---------------- ESTIMATOR PRICES ---------------- */}
          {tab === "estimator" && (
            <form
              onSubmit={handleSaveEstimatorRates}
              className="border border-charcoal/10 bg-white p-6 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/10 pb-4">
                <div>
                  <h2 className="font-display text-2xl text-charcoal">
                    SY Panel Cost Estimator Prices
                  </h2>
                  <p className="mt-1 text-xs text-stone">
                    Update default unit rates used by the public Cost Estimator.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className={btnGhost}
                    onClick={() => setEstimatorRates(mergeEstimatorRates(DEFAULT_ESTIMATOR_RATES))}
                  >
                    Reset Defaults
                  </button>
                  <button type="submit" disabled={busy} className={btnPrimary}>
                    Save Estimator Prices
                  </button>
                </div>
              </div>

              <EstimatorRatesEditor
                rates={estimatorRates}
                onChange={setEstimatorRates}
              />
            </form>
          )}

          {/* ---------------- SETTINGS & TESTIMONIALS ---------------- */}
          {tab === "settings" && (
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              <form onSubmit={handleSaveSettings} className="lg:col-span-6 border border-charcoal/10 bg-white p-6 space-y-4">
                <h2 className="font-display text-2xl">Business Contact Settings</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Phone Display</label>
                    <input className={inputClass} value={cfgPhone} onChange={(e) => setCfgPhone(e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>WhatsApp Digits</label>
                    <input className={inputClass} value={cfgWhatsapp} onChange={(e) => setCfgWhatsapp(e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Email (optional)</label>
                  <input className={inputClass} type="email" value={cfgEmail} onChange={(e) => setCfgEmail(e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Location Label</label>
                  <input className={inputClass} value={cfgLocation} onChange={(e) => setCfgLocation(e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Street Address</label>
                  <input className={inputClass} value={cfgAddress} onChange={(e) => setCfgAddress(e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Working Hours</label>
                  <input className={inputClass} value={cfgHours} onChange={(e) => setCfgHours(e.target.value)} />
                </div>
                <button type="submit" disabled={busy} className={btnPrimary}>Save Settings</button>
              </form>

              <div className="lg:col-span-6 space-y-6">
                <form onSubmit={handleAddTestimonial} className="border border-charcoal/10 bg-white p-6 space-y-4">
                  <h2 className="font-display text-2xl">Add Verified Review</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Client Name *</label>
                      <input className={inputClass} value={tName} onChange={(e) => setTName(e.target.value)} required />
                    </div>
                    <div>
                      <label className={labelClass}>Location</label>
                      <input className={inputClass} value={tLoc} onChange={(e) => setTLoc(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Project Type</label>
                    <input className={inputClass} placeholder="False ceiling" value={tType} onChange={(e) => setTType(e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>Verified Quote *</label>
                    <textarea className={inputClass} rows={3} value={tQuote} onChange={(e) => setTQuote(e.target.value)} required />
                  </div>
                  <button type="submit" disabled={busy} className={btnPrimary}>
                    <Star className="h-4 w-4" />
                    Publish Review
                  </button>
                </form>

                {testimonials.map((t) => (
                  <div key={t.id} className="border border-charcoal/10 bg-white p-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-lg">“{t.quote}”</p>
                      <p className="text-xs text-stone mt-1">{t.clientName} · {t.location}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        className={btnGhost}
                        onClick={async () => {
                          await contentRepository.toggleTestimonialVerified(t.id, !t.verified);
                          await loadDashboard();
                          refreshPublicCache();
                        }}
                      >
                        {t.verified ? "Hide" : "Verify"}
                      </button>
                      <button
                        type="button"
                        aria-label="Delete review"
                        className="text-destructive"
                        onClick={async () => {
                          await contentRepository.deleteTestimonial(t.id);
                          await loadDashboard();
                          refreshPublicCache();
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default AdminPage;
