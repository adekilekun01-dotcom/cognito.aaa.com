import type { CompanyDataRequestPublic, CompanyInvoicePublic } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  useGetCompanyDashboard,
  useGetCompanyInvoices,
  useGetCompanyLeaseStats,
  useGetMyCompanyProfile,
  useRegisterCompany,
  useRequestLeaseRenewal,
  useSubmitCompanyLeaseRequest,
} from "@/hooks/use-backend";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  BadgeCheck,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Globe,
  Info,
  Mail,
  RefreshCw,
  Shield,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────
interface RegForm {
  companyName: string;
  contactEmail: string;
  industry: string;
  website: string;
}

interface LeaseForm {
  companyName: string;
  dataTypes: string[];
  monthlyPriceCredits: string;
  durationDays: string;
  description: string;
  targetCohortSize: string;
  compensationPerUser: string;
  privacyAssuranceStatement: string;
  useCase: string;
}

interface RenewalForm {
  companyName: string | null;
  dataTypes: string[] | null;
  monthlyPriceCredits: string;
  durationDays: string;
  description: string | null;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const DATA_TYPE_OPTIONS = [
  "Sleep Data",
  "Health Metrics",
  "Behavioral Patterns",
  "Location Data",
  "Purchase History",
  "Browsing Habits",
  "Text Contributions",
  "Voice Data",
  "Financial Patterns",
  "Fitness Data",
];

const INDUSTRY_OPTIONS = [
  "Healthcare & Biotech",
  "Financial Services",
  "Consumer Research",
  "Technology",
  "Academic Research",
  "Insurance",
  "Retail & E-Commerce",
  "Other",
];

function statusColor(status: string) {
  if (status === "approved" || status === "active")
    return "border-secondary/50 text-secondary bg-secondary/10";
  if (status === "rejected")
    return "border-destructive/50 text-destructive bg-destructive/10";
  if (status === "expired")
    return "border-muted-foreground/40 text-muted-foreground bg-muted/20";
  return "border-accent/50 text-accent bg-accent/10";
}

function fmtCredits(n: bigint | number) {
  return Number(n).toLocaleString();
}

function fmtDate(ts: bigint | number | undefined) {
  if (!ts) return "—";
  return new Date(Number(ts) / 1_000_000).toLocaleDateString();
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  accent?: "gold" | "blue" | "red";
}) {
  const accentClass =
    accent === "gold"
      ? "text-secondary"
      : accent === "blue"
        ? "text-accent"
        : accent === "red"
          ? "text-destructive"
          : "text-foreground";
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex items-start gap-4">
      <div className="w-10 h-10 rounded-lg bg-muted/30 flex items-center justify-center flex-shrink-0">
        <Icon size={18} className={accentClass} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
        <p
          className={`text-xl font-bold font-display tabular-nums ${accentClass}`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

// ─── DataType Toggle ─────────────────────────────────────────────────────────
function DataTypeToggle({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (dt: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((dt) => {
        const sel = selected.includes(dt);
        return (
          <button
            key={dt}
            type="button"
            onClick={() => onToggle(dt)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-smooth ${
              sel
                ? "bg-accent/15 border-accent text-accent"
                : "bg-muted/20 border-border text-muted-foreground hover:border-accent/50 hover:text-accent/80"
            }`}
          >
            {sel ? <Check size={11} /> : <X size={11} />}
            {dt}
          </button>
        );
      })}
    </div>
  );
}

// ─── Registration Form ────────────────────────────────────────────────────────
function RegistrationForm({ onSuccess }: { onSuccess: () => void }) {
  const registerMutation = useRegisterCompany();
  const [form, setForm] = useState<RegForm>({
    companyName: "",
    contactEmail: "",
    industry: "",
    website: "",
  });
  const [touched, setTouched] = useState<
    Partial<Record<keyof RegForm, boolean>>
  >({});

  function validate() {
    const e: Partial<Record<keyof RegForm, string>> = {};
    if (!form.companyName.trim()) e.companyName = "Company name is required.";
    if (!form.contactEmail.trim() || !form.contactEmail.includes("@"))
      e.contactEmail = "Valid email is required.";
    if (!form.industry) e.industry = "Select an industry.";
    return e;
  }

  const errors = validate();
  const hasErrors = Object.keys(errors).length > 0;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({
      companyName: true,
      contactEmail: true,
      industry: true,
      website: true,
    });
    if (hasErrors) return;
    registerMutation.mutate(
      {
        companyName: form.companyName.trim(),
        contactEmail: form.contactEmail.trim(),
        industry: form.industry,
        website: form.website.trim(),
      },
      {
        onSuccess: (res) => {
          if (res.__kind__ === "ok") {
            toast.success("Company registered!", {
              description: "Your profile is under review.",
            });
            onSuccess();
          } else {
            toast.error("Registration failed", { description: res.err });
          }
        },
        onError: (err) => toast.error("Error", { description: err.message }),
      },
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-lg mx-auto"
      data-ocid="company_portal.registration.panel"
    >
      {/* Hero */}
      <div className="text-center mb-8">
        <div className="inline-flex w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/25 items-center justify-center mb-4">
          <Building2 size={26} className="text-secondary" />
        </div>
        <h2 className="font-display font-bold text-2xl text-foreground mb-1">
          Register Your Company
        </h2>
        <p className="text-sm text-muted-foreground">
          Create your company profile to start submitting data lease requests on
          the Cognito marketplace.
        </p>
      </div>

      {/* Benefits */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { icon: Users, label: "Reach verified users" },
          { icon: Shield, label: "Anonymized data" },
          { icon: Zap, label: "Real-time insights" },
        ].map(({ icon: Ic, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 bg-card border border-border rounded-xl p-3 text-center"
          >
            <Ic size={16} className="text-accent" />
            <span className="text-xs text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-card border border-border rounded-2xl overflow-hidden"
        data-ocid="company_portal.registration.form"
      >
        <div className="px-6 py-5 border-b border-border bg-muted/10">
          <p className="text-sm font-semibold text-foreground">
            Company Details
          </p>
        </div>
        <div className="px-6 py-5 space-y-5">
          {/* Company Name */}
          <div className="space-y-1.5">
            <Label
              htmlFor="reg_company"
              className="text-sm font-medium text-foreground"
            >
              Company Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="reg_company"
              placeholder="e.g. MedResearch Inc."
              value={form.companyName}
              onChange={(e) =>
                setForm((p) => ({ ...p, companyName: e.target.value }))
              }
              onBlur={() => setTouched((p) => ({ ...p, companyName: true }))}
              className={`bg-background border-input ${
                touched.companyName && errors.companyName
                  ? "border-destructive"
                  : ""
              }`}
              data-ocid="company_portal.registration.company_name.input"
            />
            {touched.companyName && errors.companyName && (
              <p
                className="text-xs text-destructive flex items-center gap-1"
                data-ocid="company_portal.registration.company_name.field_error"
              >
                <Info size={11} />
                {errors.companyName}
              </p>
            )}
          </div>
          {/* Email */}
          <div className="space-y-1.5">
            <Label
              htmlFor="reg_email"
              className="text-sm font-medium text-foreground"
            >
              Contact Email <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <Mail
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="reg_email"
                type="email"
                placeholder="contact@company.com"
                value={form.contactEmail}
                onChange={(e) =>
                  setForm((p) => ({ ...p, contactEmail: e.target.value }))
                }
                onBlur={() => setTouched((p) => ({ ...p, contactEmail: true }))}
                className={`bg-background border-input pl-9 ${
                  touched.contactEmail && errors.contactEmail
                    ? "border-destructive"
                    : ""
                }`}
                data-ocid="company_portal.registration.email.input"
              />
            </div>
            {touched.contactEmail && errors.contactEmail && (
              <p
                className="text-xs text-destructive flex items-center gap-1"
                data-ocid="company_portal.registration.email.field_error"
              >
                <Info size={11} />
                {errors.contactEmail}
              </p>
            )}
          </div>
          {/* Industry */}
          <div className="space-y-1.5">
            <Label
              htmlFor="reg_industry"
              className="text-sm font-medium text-foreground"
            >
              Industry <span className="text-destructive">*</span>
            </Label>
            <select
              id="reg_industry"
              value={form.industry}
              onChange={(e) =>
                setForm((p) => ({ ...p, industry: e.target.value }))
              }
              onBlur={() => setTouched((p) => ({ ...p, industry: true }))}
              className={`w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground border-input focus:outline-none focus:ring-2 focus:ring-ring ${
                touched.industry && errors.industry ? "border-destructive" : ""
              }`}
              data-ocid="company_portal.registration.industry.select"
            >
              <option value="">Select industry…</option>
              {INDUSTRY_OPTIONS.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
            {touched.industry && errors.industry && (
              <p
                className="text-xs text-destructive flex items-center gap-1"
                data-ocid="company_portal.registration.industry.field_error"
              >
                <Info size={11} />
                {errors.industry}
              </p>
            )}
          </div>
          {/* Website */}
          <div className="space-y-1.5">
            <Label
              htmlFor="reg_website"
              className="text-sm font-medium text-foreground"
            >
              Website{" "}
              <span className="text-muted-foreground text-xs">(optional)</span>
            </Label>
            <div className="relative">
              <Globe
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="reg_website"
                placeholder="https://company.com"
                value={form.website}
                onChange={(e) =>
                  setForm((p) => ({ ...p, website: e.target.value }))
                }
                className="bg-background border-input pl-9"
                data-ocid="company_portal.registration.website.input"
              />
            </div>
          </div>
        </div>
        <div className="px-6 py-4 bg-muted/10 border-t border-border flex justify-end">
          <Button
            type="submit"
            disabled={registerMutation.isPending}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 min-w-36"
            data-ocid="company_portal.registration.submit_button"
          >
            {registerMutation.isPending ? "Registering…" : "Register Company"}
          </Button>
        </div>
      </form>
    </motion.div>
  );
}

// ─── Submit Request Tab ───────────────────────────────────────────────────────
function SubmitRequestTab({
  defaultCompanyName,
}: { defaultCompanyName: string }) {
  const submitMutation = useSubmitCompanyLeaseRequest();
  const [form, setForm] = useState<LeaseForm>({
    companyName: defaultCompanyName,
    dataTypes: [],
    monthlyPriceCredits: "",
    durationDays: "30",
    description: "",
    targetCohortSize: "500",
    compensationPerUser: "5",
    privacyAssuranceStatement: "",
    useCase: "",
  });
  const [touched, setTouched] = useState<
    Partial<Record<keyof LeaseForm, boolean>>
  >({});
  const [success, setSuccess] = useState(false);

  function validate() {
    const e: Partial<Record<keyof LeaseForm, string>> = {};
    if (!form.companyName.trim()) e.companyName = "Required.";
    if (form.dataTypes.length === 0)
      e.dataTypes = "Select at least one data type.";
    const price = Number(form.monthlyPriceCredits);
    if (!form.monthlyPriceCredits || Number.isNaN(price) || price < 0)
      e.monthlyPriceCredits = "Enter a valid price.";
    const days = Number(form.durationDays);
    if (!form.durationDays || Number.isNaN(days) || days < 1 || days > 365)
      e.durationDays = "1–365 days.";
    if (!form.description.trim() || form.description.trim().length < 50)
      e.description = "Description must be at least 50 characters.";
    if (!form.useCase.trim()) e.useCase = "Use case is required.";
    if (!form.privacyAssuranceStatement.trim())
      e.privacyAssuranceStatement = "Privacy statement is required.";
    return e;
  }

  const errors = validate();
  const hasErrors = Object.keys(errors).length > 0;

  function touchAll() {
    setTouched({
      companyName: true,
      dataTypes: true,
      monthlyPriceCredits: true,
      durationDays: true,
      description: true,
      useCase: true,
      privacyAssuranceStatement: true,
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    touchAll();
    if (hasErrors) return;
    submitMutation.mutate(
      {
        companyName: form.companyName.trim(),
        dataTypes: form.dataTypes,
        monthlyPriceCredits: BigInt(
          Math.round(Number(form.monthlyPriceCredits)),
        ),
        durationDays: BigInt(Number(form.durationDays)),
        description: form.description.trim(),
        targetCohortSize: BigInt(Number(form.targetCohortSize) || 500),
        compensationPerUser: BigInt(
          Math.round(Number(form.compensationPerUser) * 100),
        ),
        privacyAssuranceStatement: form.privacyAssuranceStatement.trim(),
        useCase: form.useCase.trim(),
        requestedDataTypes: form.dataTypes,
      },
      {
        onSuccess: (res) => {
          if (res.__kind__ === "ok") {
            toast.success("Request submitted!", {
              description:
                "Cognito admins will review within 2–3 business days.",
            });
            setSuccess(true);
          } else {
            toast.error("Submission failed", { description: res.err });
          }
        },
        onError: (err) => toast.error("Error", { description: err.message }),
      },
    );
  }

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto py-12 text-center"
        data-ocid="company_portal.submit_request.success_state"
      >
        <div className="w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/30 flex items-center justify-center mx-auto mb-4">
          <BadgeCheck size={26} className="text-secondary" />
        </div>
        <h3 className="font-display font-bold text-xl text-foreground mb-2">
          Request Submitted!
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          Your data lease request is pending admin review. You'll see it in the
          My Requests tab once approved.
        </p>
        <Button
          type="button"
          onClick={() => setSuccess(false)}
          className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
          data-ocid="company_portal.submit_request.submit_another_button"
        >
          Submit Another
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-card border border-border rounded-2xl overflow-hidden"
      data-ocid="company_portal.submit_request.form"
    >
      {/* Section header */}
      <div className="px-6 py-4 border-b border-border bg-muted/10 flex items-center gap-2">
        <Building2 size={14} className="text-muted-foreground" />
        <p className="text-sm font-semibold text-foreground">
          Company & Request Details
        </p>
      </div>
      <div className="px-6 py-5 space-y-5 border-b border-border">
        {/* Company name */}
        <div className="space-y-1.5">
          <Label
            htmlFor="sr_company"
            className="text-sm font-medium text-foreground"
          >
            Company Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="sr_company"
            value={form.companyName}
            onChange={(e) =>
              setForm((p) => ({ ...p, companyName: e.target.value }))
            }
            onBlur={() => setTouched((p) => ({ ...p, companyName: true }))}
            className={`bg-background border-input ${
              touched.companyName && errors.companyName
                ? "border-destructive"
                : ""
            }`}
            data-ocid="company_portal.submit_request.company_name.input"
          />
          {touched.companyName && errors.companyName && (
            <p
              className="text-xs text-destructive flex items-center gap-1"
              data-ocid="company_portal.submit_request.company_name.field_error"
            >
              <Info size={11} />
              {errors.companyName}
            </p>
          )}
        </div>
        {/* Use case */}
        <div className="space-y-1.5">
          <Label
            htmlFor="sr_usecase"
            className="text-sm font-medium text-foreground"
          >
            Use Case <span className="text-destructive">*</span>
          </Label>
          <Input
            id="sr_usecase"
            placeholder="e.g. Sleep disorder research for clinical trial"
            value={form.useCase}
            onChange={(e) =>
              setForm((p) => ({ ...p, useCase: e.target.value }))
            }
            onBlur={() => setTouched((p) => ({ ...p, useCase: true }))}
            className={`bg-background border-input ${
              touched.useCase && errors.useCase ? "border-destructive" : ""
            }`}
            data-ocid="company_portal.submit_request.use_case.input"
          />
          {touched.useCase && errors.useCase && (
            <p
              className="text-xs text-destructive flex items-center gap-1"
              data-ocid="company_portal.submit_request.use_case.field_error"
            >
              <Info size={11} />
              {errors.useCase}
            </p>
          )}
        </div>
        {/* Data types */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">
            Data Types <span className="text-destructive">*</span>
          </Label>
          <p className="text-xs text-muted-foreground">
            Select all categories relevant to your research.
          </p>
          <DataTypeToggle
            options={DATA_TYPE_OPTIONS}
            selected={form.dataTypes}
            onToggle={(dt) => {
              setForm((p) => ({
                ...p,
                dataTypes: p.dataTypes.includes(dt)
                  ? p.dataTypes.filter((t) => t !== dt)
                  : [...p.dataTypes, dt],
              }));
              setTouched((p) => ({ ...p, dataTypes: true }));
            }}
          />
          {touched.dataTypes && errors.dataTypes && (
            <p
              className="text-xs text-destructive flex items-center gap-1"
              data-ocid="company_portal.submit_request.data_types.field_error"
            >
              <Info size={11} />
              {errors.dataTypes}
            </p>
          )}
        </div>
      </div>

      {/* Pricing & size */}
      <div className="px-6 py-4 border-b border-border bg-muted/10 flex items-center gap-2">
        <TrendingUp size={14} className="text-muted-foreground" />
        <p className="text-sm font-semibold text-foreground">
          Pricing & Cohort
        </p>
      </div>
      <div className="px-6 py-5 grid grid-cols-2 gap-4 border-b border-border">
        <div className="space-y-1.5">
          <Label
            htmlFor="sr_price"
            className="text-sm font-medium text-foreground"
          >
            Monthly Price (cr) <span className="text-destructive">*</span>
          </Label>
          <Input
            id="sr_price"
            type="number"
            min={0}
            step={1}
            placeholder="500"
            value={form.monthlyPriceCredits}
            onChange={(e) =>
              setForm((p) => ({ ...p, monthlyPriceCredits: e.target.value }))
            }
            onBlur={() =>
              setTouched((p) => ({ ...p, monthlyPriceCredits: true }))
            }
            className={`bg-background border-input ${
              touched.monthlyPriceCredits && errors.monthlyPriceCredits
                ? "border-destructive"
                : ""
            }`}
            data-ocid="company_portal.submit_request.monthly_price.input"
          />
          {touched.monthlyPriceCredits && errors.monthlyPriceCredits && (
            <p
              className="text-xs text-destructive flex items-center gap-1"
              data-ocid="company_portal.submit_request.monthly_price.field_error"
            >
              <Info size={11} />
              {errors.monthlyPriceCredits}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label
            htmlFor="sr_comp"
            className="text-sm font-medium text-foreground"
          >
            Compensation / User ($)
          </Label>
          <Input
            id="sr_comp"
            type="number"
            min={0}
            step={0.01}
            placeholder="5.00"
            value={form.compensationPerUser}
            onChange={(e) =>
              setForm((p) => ({ ...p, compensationPerUser: e.target.value }))
            }
            className="bg-background border-input"
            data-ocid="company_portal.submit_request.compensation.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label
            htmlFor="sr_duration"
            className="text-sm font-medium text-foreground"
          >
            Duration (days) <span className="text-destructive">*</span>
          </Label>
          <Input
            id="sr_duration"
            type="number"
            min={1}
            max={365}
            step={1}
            placeholder="30"
            value={form.durationDays}
            onChange={(e) =>
              setForm((p) => ({ ...p, durationDays: e.target.value }))
            }
            onBlur={() => setTouched((p) => ({ ...p, durationDays: true }))}
            className={`bg-background border-input ${
              touched.durationDays && errors.durationDays
                ? "border-destructive"
                : ""
            }`}
            data-ocid="company_portal.submit_request.duration.input"
          />
          {touched.durationDays && errors.durationDays && (
            <p
              className="text-xs text-destructive flex items-center gap-1"
              data-ocid="company_portal.submit_request.duration.field_error"
            >
              <Info size={11} />
              {errors.durationDays}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label
            htmlFor="sr_cohort"
            className="text-sm font-medium text-foreground"
          >
            Target Cohort Size
          </Label>
          <Input
            id="sr_cohort"
            type="number"
            min={1}
            step={1}
            placeholder="500"
            value={form.targetCohortSize}
            onChange={(e) =>
              setForm((p) => ({ ...p, targetCohortSize: e.target.value }))
            }
            className="bg-background border-input"
            data-ocid="company_portal.submit_request.cohort_size.input"
          />
        </div>
      </div>

      {/* Description */}
      <div className="px-6 py-4 border-b border-border bg-muted/10 flex items-center gap-2">
        <FileText size={14} className="text-muted-foreground" />
        <p className="text-sm font-semibold text-foreground">
          Use Case & Privacy
        </p>
      </div>
      <div className="px-6 py-5 space-y-5 border-b border-border">
        <div className="space-y-1.5">
          <Label
            htmlFor="sr_desc"
            className="text-sm font-medium text-foreground"
          >
            Description <span className="text-destructive">*</span>
          </Label>
          <p className="text-xs text-muted-foreground">
            Explain how the data will be used. Users read this before opting in.
          </p>
          <Textarea
            id="sr_desc"
            rows={4}
            placeholder="Describe your research goals, methodology, and how privacy will be maintained…"
            value={form.description}
            onChange={(e) =>
              setForm((p) => ({ ...p, description: e.target.value }))
            }
            onBlur={() => setTouched((p) => ({ ...p, description: true }))}
            className={`bg-background border-input resize-none ${
              touched.description && errors.description
                ? "border-destructive"
                : ""
            }`}
            data-ocid="company_portal.submit_request.description.textarea"
          />
          {touched.description && errors.description && (
            <p
              className="text-xs text-destructive flex items-center gap-1"
              data-ocid="company_portal.submit_request.description.field_error"
            >
              <Info size={11} />
              {errors.description}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label
            htmlFor="sr_privacy"
            className="text-sm font-medium text-foreground"
          >
            Privacy Assurance Statement{" "}
            <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="sr_privacy"
            rows={3}
            placeholder="State how you will protect user data and comply with privacy regulations…"
            value={form.privacyAssuranceStatement}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                privacyAssuranceStatement: e.target.value,
              }))
            }
            onBlur={() =>
              setTouched((p) => ({ ...p, privacyAssuranceStatement: true }))
            }
            className={`bg-background border-input resize-none ${
              touched.privacyAssuranceStatement &&
              errors.privacyAssuranceStatement
                ? "border-destructive"
                : ""
            }`}
            data-ocid="company_portal.submit_request.privacy_statement.textarea"
          />
          {touched.privacyAssuranceStatement &&
            errors.privacyAssuranceStatement && (
              <p
                className="text-xs text-destructive flex items-center gap-1"
                data-ocid="company_portal.submit_request.privacy_statement.field_error"
              >
                <Info size={11} />
                {errors.privacyAssuranceStatement}
              </p>
            )}
        </div>
      </div>

      <div className="px-6 py-4 bg-muted/10 flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground flex items-center gap-1.5">
          <Shield size={12} />
          Reviewed by Cognito admins before going live
        </p>
        <Button
          type="submit"
          disabled={submitMutation.isPending}
          className="bg-secondary text-secondary-foreground hover:bg-secondary/90 min-w-36"
          data-ocid="company_portal.submit_request.submit_button"
        >
          {submitMutation.isPending ? "Submitting…" : "Submit Request"}
        </Button>
      </div>
    </form>
  );
}

// ─── Renewal Modal ────────────────────────────────────────────────────────────
function RenewalModal({
  request,
  onClose,
}: {
  request: CompanyDataRequestPublic;
  onClose: () => void;
}) {
  const renewalMutation = useRequestLeaseRenewal();
  const [form, setForm] = useState<RenewalForm>({
    companyName: null,
    dataTypes: null,
    monthlyPriceCredits: String(Number(request.monthlyPriceCredits)),
    durationDays: String(Number(request.durationDays)),
    description: null,
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    renewalMutation.mutate(
      {
        originalRequestId: request.id,
        updatedCompanyName: form.companyName,
        updatedDataTypes: form.dataTypes,
        updatedMonthlyPriceCredits: form.monthlyPriceCredits
          ? BigInt(Math.round(Number(form.monthlyPriceCredits)))
          : null,
        updatedDurationDays: form.durationDays
          ? BigInt(Number(form.durationDays))
          : null,
        updatedDescription: form.description,
      },
      {
        onSuccess: (res) => {
          if (res.__kind__ === "ok") {
            toast.success("Renewal submitted!", {
              description: "New request created pending admin review.",
            });
            onClose();
          } else {
            toast.error("Renewal failed", { description: res.err });
          }
        },
        onError: (err) => toast.error("Error", { description: err.message }),
      },
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      data-ocid="company_portal.renewal.dialog"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card border border-border rounded-2xl w-full max-w-md shadow-gold-glow overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 className="font-display font-bold text-base text-foreground">
            Renew Lease
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="company_portal.renewal.close_button"
          >
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <p className="text-xs text-muted-foreground">
            Update terms for the renewal. Leave blank to keep existing values.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="renew_price"
                className="text-sm font-medium text-foreground"
              >
                Monthly Price (cr)
              </Label>
              <Input
                id="renew_price"
                type="number"
                min={0}
                value={form.monthlyPriceCredits}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    monthlyPriceCredits: e.target.value,
                  }))
                }
                className="bg-background border-input"
                data-ocid="company_portal.renewal.monthly_price.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="renew_duration"
                className="text-sm font-medium text-foreground"
              >
                Duration (days)
              </Label>
              <Input
                id="renew_duration"
                type="number"
                min={1}
                max={365}
                value={form.durationDays}
                onChange={(e) =>
                  setForm((p) => ({ ...p, durationDays: e.target.value }))
                }
                className="bg-background border-input"
                data-ocid="company_portal.renewal.duration.input"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-border"
              data-ocid="company_portal.renewal.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={renewalMutation.isPending}
              className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              data-ocid="company_portal.renewal.confirm_button"
            >
              {renewalMutation.isPending ? "Submitting…" : "Submit Renewal"}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Lease Stats Row ─────────────────────────────────────────────────────────
function LeaseStatsRow({ requestId }: { requestId: bigint }) {
  const { data: stats, isLoading } = useGetCompanyLeaseStats(requestId);
  if (isLoading) return <Skeleton className="h-4 w-32" />;
  if (!stats)
    return <span className="text-xs text-muted-foreground">No stats</span>;
  return (
    <div className="flex items-center gap-3 text-xs">
      <span className="text-muted-foreground">
        Accepted:{" "}
        <span className="text-foreground font-medium">
          {fmtCredits(stats.totalAccepted)}/
          {fmtCredits(stats.totalUsersInvited)}
        </span>
      </span>
      <span className="text-muted-foreground">
        Downloads:{" "}
        <span className="text-accent font-medium">
          {fmtCredits(stats.dataDownloadCount)}
        </span>
      </span>
      <span className="text-muted-foreground">
        Spend:{" "}
        <span className="text-secondary font-medium">
          {fmtCredits(stats.totalSpend)} cr
        </span>
      </span>
    </div>
  );
}

// ─── Main Portal ──────────────────────────────────────────────────────────────
export default function CompanyPortalPage() {
  const navigate = useNavigate();
  const { data: profile, isLoading: profileLoading } = useGetMyCompanyProfile();
  const { data: dashboard, isLoading: dashLoading } = useGetCompanyDashboard();
  const { data: invoices, isLoading: invoicesLoading } =
    useGetCompanyInvoices();
  const [renewingRequest, setRenewingRequest] =
    useState<CompanyDataRequestPublic | null>(null);
  const [_registering, setRegistering] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");

  // Show registration if no profile yet
  const showRegistration = !profileLoading && !profile;

  if (profileLoading) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center"
        data-ocid="company_portal.loading_state"
      >
        <div className="text-center">
          <div className="w-10 h-10 rounded-full border-2 border-secondary border-t-transparent animate-spin mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">
            Loading company portal…
          </p>
        </div>
      </div>
    );
  }

  if (showRegistration) {
    return (
      <div
        className="min-h-screen bg-background py-12 px-4"
        data-ocid="company_portal.page"
      >
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
          >
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground -ml-1"
              onClick={() => navigate({ to: "/marketplace" })}
              data-ocid="company_portal.back_button"
            >
              ← Back to Marketplace
            </Button>
          </motion.div>
          <RegistrationForm onSuccess={() => setRegistering(false)} />
        </div>
      </div>
    );
  }

  const requests: CompanyDataRequestPublic[] = dashboard?.activeRequests ?? [];
  const allRequests: CompanyDataRequestPublic[] = requests;

  return (
    <div className="min-h-screen bg-background" data-ocid="company_portal.page">
      {renewingRequest && (
        <RenewalModal
          request={renewingRequest}
          onClose={() => setRenewingRequest(null)}
        />
      )}

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-start justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center">
                <Building2 size={18} className="text-secondary" />
              </div>
              <div>
                <h1 className="font-display font-bold text-2xl text-foreground">
                  {profile?.companyName ?? "Company Portal"}
                </h1>
                <div className="flex items-center gap-2">
                  <Badge
                    className={`text-xs border ${
                      profile?.status === "active"
                        ? "border-secondary/50 text-secondary bg-secondary/10"
                        : profile?.status === "suspended"
                          ? "border-destructive/50 text-destructive bg-destructive/10"
                          : "border-accent/50 text-accent bg-accent/10"
                    }`}
                  >
                    {profile?.status === "active" ? (
                      <>
                        <CheckCircle2 size={10} className="mr-1" />
                        Active
                      </>
                    ) : profile?.status === "pending_approval" ? (
                      <>
                        <Clock size={10} className="mr-1" />
                        Pending Approval
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={10} className="mr-1" />
                        {profile?.status}
                      </>
                    )}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {profile?.industry}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-border text-muted-foreground hover:text-foreground"
            onClick={() => navigate({ to: "/marketplace" })}
            data-ocid="company_portal.marketplace_button"
          >
            ← Marketplace
          </Button>
        </motion.div>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <div className="overflow-x-auto">
            <TabsList
              className="bg-card border border-border p-1 rounded-xl flex min-w-max"
              data-ocid="company_portal.tabs"
            >
              <TabsTrigger
                value="dashboard"
                data-ocid="company_portal.dashboard.tab"
              >
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="submit" data-ocid="company_portal.submit.tab">
                Submit Request
              </TabsTrigger>
              <TabsTrigger
                value="requests"
                data-ocid="company_portal.requests.tab"
              >
                My Requests
              </TabsTrigger>
              <TabsTrigger value="leases" data-ocid="company_portal.leases.tab">
                Active Leases
              </TabsTrigger>
              <TabsTrigger
                value="invoices"
                data-ocid="company_portal.invoices.tab"
              >
                Invoices
              </TabsTrigger>
            </TabsList>
          </div>

          {/* ── Dashboard Tab ─────────────────────────────────────── */}
          <TabsContent value="dashboard">
            {dashLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["a", "b", "c", "d"].map((k) => (
                  <Skeleton key={k} className="h-24 rounded-xl" />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
                data-ocid="company_portal.dashboard.section"
              >
                {/* Stat grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <StatCard
                    icon={FileText}
                    label="Active Leases"
                    value={fmtCredits(dashboard?.activeLeaseCount ?? 0n)}
                    accent="blue"
                  />
                  <StatCard
                    icon={TrendingUp}
                    label="Total Spend"
                    value={`${fmtCredits(dashboard?.totalSpend ?? 0n)} cr`}
                    accent="gold"
                  />
                  <StatCard
                    icon={Users}
                    label="Users Reached"
                    value={fmtCredits(dashboard?.totalUsersReached ?? 0n)}
                    accent="blue"
                  />
                  <StatCard
                    icon={BarChart3}
                    label="Pending Invoices"
                    value={(dashboard?.pendingInvoices ?? []).length}
                    accent={
                      (dashboard?.pendingInvoices ?? []).length > 0
                        ? "gold"
                        : undefined
                    }
                  />
                </div>

                {/* Quick actions */}
                <div className="bg-card border border-border rounded-xl p-5">
                  <p className="text-sm font-semibold text-foreground mb-4">
                    Quick Actions
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      type="button"
                      size="sm"
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                      onClick={() => setActiveTab("submit")}
                      data-ocid="company_portal.dashboard.new_request_button"
                    >
                      <Zap size={13} className="mr-1.5" />
                      New Data Request
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="border-border"
                      onClick={() => setActiveTab("invoices")}
                      data-ocid="company_portal.dashboard.view_invoices_button"
                    >
                      <FileText size={13} className="mr-1.5" />
                      View Invoices
                    </Button>
                  </div>
                </div>

                {/* Recent active requests */}
                {requests.length > 0 && (
                  <div className="bg-card border border-border rounded-xl overflow-hidden">
                    <div className="px-5 py-4 border-b border-border">
                      <p className="text-sm font-semibold text-foreground">
                        Recent Active Requests
                      </p>
                    </div>
                    <div className="divide-y divide-border">
                      {requests.slice(0, 3).map((req, idx) => (
                        <div
                          key={String(req.id)}
                          className="px-5 py-4 flex items-center justify-between gap-4"
                          data-ocid={`company_portal.dashboard.request.item.${idx + 1}`}
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {req.companyName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {req.dataTypes.slice(0, 2).join(", ")}
                            </p>
                          </div>
                          <Badge
                            className={`text-xs border flex-shrink-0 ${statusColor(req.status as string)}`}
                          >
                            {req.status as string}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </TabsContent>

          {/* ── Submit Request Tab ─────────────────────────────────── */}
          <TabsContent value="submit">
            <SubmitRequestTab defaultCompanyName={profile?.companyName ?? ""} />
          </TabsContent>

          {/* ── My Requests Tab ──────────────────────────────────────── */}
          <TabsContent value="requests">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
              data-ocid="company_portal.requests.list"
            >
              {allRequests.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-16 bg-card border border-border rounded-xl"
                  data-ocid="company_portal.requests.empty_state"
                >
                  <FileText size={32} className="text-muted-foreground mb-3" />
                  <p className="text-sm font-medium text-foreground">
                    No requests yet
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Submit your first data lease request to get started.
                  </p>
                </div>
              ) : (
                allRequests.map((req, idx) => (
                  <RequestRow
                    key={String(req.id)}
                    request={req}
                    index={idx + 1}
                    onRenew={() => setRenewingRequest(req)}
                  />
                ))
              )}
            </motion.div>
          </TabsContent>

          {/* ── Active Leases Tab ─────────────────────────────────────── */}
          <TabsContent value="leases">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
              data-ocid="company_portal.leases.list"
            >
              {requests.filter(
                (r) => r.status === "approved" || r.status === "active",
              ).length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-16 bg-card border border-border rounded-xl"
                  data-ocid="company_portal.leases.empty_state"
                >
                  <BarChart3 size={32} className="text-muted-foreground mb-3" />
                  <p className="text-sm font-medium text-foreground">
                    No active leases
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Submit and get a request approved to start leasing data.
                  </p>
                </div>
              ) : (
                requests
                  .filter(
                    (r) => r.status === "approved" || r.status === "active",
                  )
                  .map((req, idx) => (
                    <ActiveLeaseRow
                      key={String(req.id)}
                      request={req}
                      index={idx + 1}
                      onRenew={() => setRenewingRequest(req)}
                    />
                  ))
              )}
            </motion.div>
          </TabsContent>

          {/* ── Invoices Tab ──────────────────────────────────────────── */}
          <TabsContent value="invoices">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              data-ocid="company_portal.invoices.table"
            >
              {invoicesLoading ? (
                <div className="space-y-2">
                  {["a", "b", "c", "d"].map((k) => (
                    <Skeleton key={k} className="h-16 rounded-xl" />
                  ))}
                </div>
              ) : (invoices ?? []).length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-16 bg-card border border-border rounded-xl"
                  data-ocid="company_portal.invoices.empty_state"
                >
                  <FileText size={32} className="text-muted-foreground mb-3" />
                  <p className="text-sm font-medium text-foreground">
                    No invoices yet
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Invoices will appear once a lease is active.
                  </p>
                </div>
              ) : (
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/20">
                        <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Invoice
                        </th>
                        <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Platform Fee
                        </th>
                        <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Net to Users
                        </th>
                        <th className="px-5 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          Paid
                        </th>
                        <th className="px-3 py-3" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {(invoices ?? []).map((inv, idx) => (
                        <InvoiceRow
                          key={String(inv.id)}
                          invoice={inv}
                          index={idx + 1}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// ─── Request Row ──────────────────────────────────────────────────────────────
function RequestRow({
  request: req,
  index,
  onRenew,
}: {
  request: CompanyDataRequestPublic;
  index: number;
  onRenew: () => void;
}) {
  const status = req.status as string;
  const isExpired = status === "expired";
  return (
    <div
      className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
      data-ocid={`company_portal.requests.item.${index}`}
    >
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm font-semibold text-foreground">
            {req.companyName}
          </p>
          <Badge className={`text-xs border ${statusColor(status)}`}>
            {status}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-1">
          {req.useCase || req.description}
        </p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>
            {req.dataTypes.slice(0, 2).join(", ")}
            {req.dataTypes.length > 2 ? ` +${req.dataTypes.length - 2}` : ""}
          </span>
          <span className="text-border">·</span>
          <span>{fmtCredits(req.monthlyPriceCredits)} cr/mo</span>
          <span className="text-border">·</span>
          <span>{Number(req.durationDays)}d</span>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {(isExpired || status === "approved") && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="border-secondary/40 text-secondary hover:bg-secondary/10"
            onClick={onRenew}
            data-ocid={`company_portal.requests.renew_button.${index}`}
          >
            <RefreshCw size={13} className="mr-1.5" />
            Renew
          </Button>
        )}
        <span className="text-xs text-muted-foreground">
          Submitted {fmtDate(req.submittedAt)}
        </span>
      </div>
    </div>
  );
}

// ─── Active Lease Row ─────────────────────────────────────────────────────────
function ActiveLeaseRow({
  request: req,
  index,
  onRenew,
}: {
  request: CompanyDataRequestPublic;
  index: number;
  onRenew: () => void;
}) {
  return (
    <div
      className="bg-card border border-secondary/20 rounded-xl p-5 space-y-3"
      data-ocid={`company_portal.leases.item.${index}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-foreground">
            {req.companyName}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {req.useCase || req.description.slice(0, 60)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="text-xs border border-secondary/50 text-secondary bg-secondary/10">
            <Check size={10} className="mr-1" />
            Active
          </Badge>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="border-secondary/40 text-secondary hover:bg-secondary/10"
            onClick={onRenew}
            data-ocid={`company_portal.leases.renew_button.${index}`}
          >
            <RefreshCw size={12} className="mr-1" />
            Renew
          </Button>
        </div>
      </div>
      <LeaseStatsRow requestId={req.id} />
      <div className="flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-3">
        <span>
          Duration:{" "}
          <span className="text-foreground">{Number(req.durationDays)}d</span>
        </span>
        <span>
          Price:{" "}
          <span className="text-secondary font-medium">
            {fmtCredits(req.monthlyPriceCredits)} cr/mo
          </span>
        </span>
        {req.approvedAt && (
          <span>
            Approved:{" "}
            <span className="text-foreground">{fmtDate(req.approvedAt)}</span>
          </span>
        )}
      </div>
    </div>
  );
}

// ─── Invoice Row ──────────────────────────────────────────────────────────────
function InvoiceRow({
  invoice: inv,
  index,
}: {
  invoice: CompanyInvoicePublic;
  index: number;
}) {
  const isPaid = inv.status === "paid";
  return (
    <tr
      className="hover:bg-muted/10 transition-colors"
      data-ocid={`company_portal.invoices.item.${index}`}
    >
      <td className="px-5 py-4">
        <span className="text-sm font-medium text-foreground">
          INV-{String(inv.id).padStart(4, "0")}
        </span>
      </td>
      <td className="px-5 py-4 text-right">
        <span className="text-sm font-bold text-secondary tabular-nums">
          {fmtCredits(inv.amountCharged)} cr
        </span>
      </td>
      <td className="px-5 py-4 text-right">
        <span className="text-sm text-muted-foreground tabular-nums">
          {fmtCredits(inv.platformFee)} cr
        </span>
      </td>
      <td className="px-5 py-4 text-right">
        <span className="text-sm text-accent tabular-nums">
          {fmtCredits(inv.netToUsers)} cr
        </span>
      </td>
      <td className="px-5 py-4 text-center">
        <Badge
          className={`text-xs border ${isPaid ? "border-secondary/50 text-secondary bg-secondary/10" : "border-accent/50 text-accent bg-accent/10"}`}
        >
          {isPaid ? (
            <>
              <Check size={10} className="mr-1" />
              Paid
            </>
          ) : (
            <>
              <Clock size={10} className="mr-1" />
              Pending
            </>
          )}
        </Badge>
      </td>
      <td className="px-5 py-4 text-right">
        <span className="text-xs text-muted-foreground">
          {fmtDate(inv.paidAt)}
        </span>
      </td>
      <td className="px-3 py-4 text-right">
        <button
          type="button"
          className="p-1.5 rounded text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors"
          aria-label="Download invoice"
          data-ocid={`company_portal.invoices.download_button.${index}`}
        >
          <Download size={14} />
        </button>
      </td>
    </tr>
  );
}

import type React from "react";
