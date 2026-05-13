import { c as createLucideIcon, a as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, e as Building2, f as Skeleton, F as FileText, T as TrendingUp, U as Users, z as ChartColumn, S as Shield, X, A as Download } from "./index-CLZl3THC.js";
import { B as Badge } from "./badge-CT9yAvCP.js";
import { I as Input } from "./input-RQ3NIOzb.js";
import { L as Label } from "./label-B14oj15a.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CJ2RJk33.js";
import { T as Textarea } from "./textarea-BFS5sPgp.js";
import { F as useGetMyCompanyProfile, G as useGetCompanyDashboard, H as useGetCompanyInvoices, I as useRegisterCompany, J as useRequestLeaseRenewal, K as useSubmitCompanyLeaseRequest, L as useGetCompanyLeaseStats } from "./index-m_pRHqsn.js";
import { toast as ue } from "./index-Cab_id69.js";
import { m as motion } from "./proxy-DPYDOd2y.js";
import { C as CircleCheck } from "./circle-check-BZU9uT81.js";
import { C as Clock } from "./clock-C0d-6Qw9.js";
import { T as TriangleAlert } from "./triangle-alert-BVKT4AeT.js";
import { Z as Zap } from "./zap-QUhxfTNG.js";
import { I as Info } from "./info-B-2YAGnD.js";
import { G as Globe } from "./globe-D1NhBe1F.js";
import { B as BadgeCheck } from "./badge-check-Dhqtbmm9.js";
import { R as RefreshCw } from "./refresh-cw-GygaPJYa.js";
import { C as Check } from "./check-B4fk2YEy.js";
import "./index-CnFvKwj6.js";
import "./index-J5z73MEJ.js";
import "./useMutation-fWHqMSNQ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode);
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
  "Fitness Data"
];
const INDUSTRY_OPTIONS = [
  "Healthcare & Biotech",
  "Financial Services",
  "Consumer Research",
  "Technology",
  "Academic Research",
  "Insurance",
  "Retail & E-Commerce",
  "Other"
];
function statusColor(status) {
  if (status === "approved" || status === "active")
    return "border-secondary/50 text-secondary bg-secondary/10";
  if (status === "rejected")
    return "border-destructive/50 text-destructive bg-destructive/10";
  if (status === "expired")
    return "border-muted-foreground/40 text-muted-foreground bg-muted/20";
  return "border-accent/50 text-accent bg-accent/10";
}
function fmtCredits(n) {
  return Number(n).toLocaleString();
}
function fmtDate(ts) {
  if (!ts) return "—";
  return new Date(Number(ts) / 1e6).toLocaleDateString();
}
function StatCard({
  icon: Icon,
  label,
  value,
  accent
}) {
  const accentClass = accent === "gold" ? "text-secondary" : accent === "blue" ? "text-accent" : accent === "red" ? "text-destructive" : "text-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 flex items-start gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-muted/30 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: accentClass }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: `text-xl font-bold font-display tabular-nums ${accentClass}`,
          children: value
        }
      )
    ] })
  ] });
}
function DataTypeToggle({
  options,
  selected,
  onToggle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: options.map((dt) => {
    const sel = selected.includes(dt);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => onToggle(dt),
        className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-smooth ${sel ? "bg-accent/15 border-accent text-accent" : "bg-muted/20 border-border text-muted-foreground hover:border-accent/50 hover:text-accent/80"}`,
        children: [
          sel ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 11 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 11 }),
          dt
        ]
      },
      dt
    );
  }) });
}
function RegistrationForm({ onSuccess }) {
  const registerMutation = useRegisterCompany();
  const [form, setForm] = reactExports.useState({
    companyName: "",
    contactEmail: "",
    industry: "",
    website: ""
  });
  const [touched, setTouched] = reactExports.useState({});
  function validate() {
    const e = {};
    if (!form.companyName.trim()) e.companyName = "Company name is required.";
    if (!form.contactEmail.trim() || !form.contactEmail.includes("@"))
      e.contactEmail = "Valid email is required.";
    if (!form.industry) e.industry = "Select an industry.";
    return e;
  }
  const errors = validate();
  const hasErrors = Object.keys(errors).length > 0;
  function handleSubmit(e) {
    e.preventDefault();
    setTouched({
      companyName: true,
      contactEmail: true,
      industry: true,
      website: true
    });
    if (hasErrors) return;
    registerMutation.mutate(
      {
        companyName: form.companyName.trim(),
        contactEmail: form.contactEmail.trim(),
        industry: form.industry,
        website: form.website.trim()
      },
      {
        onSuccess: (res) => {
          if (res.__kind__ === "ok") {
            ue.success("Company registered!", {
              description: "Your profile is under review."
            });
            onSuccess();
          } else {
            ue.error("Registration failed", { description: res.err });
          }
        },
        onError: (err) => ue.error("Error", { description: err.message })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      className: "max-w-lg mx-auto",
      "data-ocid": "company_portal.registration.panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/25 items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 26, className: "text-secondary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-1", children: "Register Your Company" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Create your company profile to start submitting data lease requests on the Cognito marketplace." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-8", children: [
          { icon: Users, label: "Reach verified users" },
          { icon: Shield, label: "Anonymized data" },
          { icon: Zap, label: "Real-time insights" }
        ].map(({ icon: Ic, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center gap-2 bg-card border border-border rounded-xl p-3 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Ic, { size: 16, className: "text-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label })
            ]
          },
          label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            noValidate: true,
            className: "bg-card border border-border rounded-2xl overflow-hidden",
            "data-ocid": "company_portal.registration.form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-5 border-b border-border bg-muted/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Company Details" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 space-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "reg_company",
                      className: "text-sm font-medium text-foreground",
                      children: [
                        "Company Name ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "reg_company",
                      placeholder: "e.g. MedResearch Inc.",
                      value: form.companyName,
                      onChange: (e) => setForm((p) => ({ ...p, companyName: e.target.value })),
                      onBlur: () => setTouched((p) => ({ ...p, companyName: true })),
                      className: `bg-background border-input ${touched.companyName && errors.companyName ? "border-destructive" : ""}`,
                      "data-ocid": "company_portal.registration.company_name.input"
                    }
                  ),
                  touched.companyName && errors.companyName && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-xs text-destructive flex items-center gap-1",
                      "data-ocid": "company_portal.registration.company_name.field_error",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                        errors.companyName
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "reg_email",
                      className: "text-sm font-medium text-foreground",
                      children: [
                        "Contact Email ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Mail,
                      {
                        size: 14,
                        className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "reg_email",
                        type: "email",
                        placeholder: "contact@company.com",
                        value: form.contactEmail,
                        onChange: (e) => setForm((p) => ({ ...p, contactEmail: e.target.value })),
                        onBlur: () => setTouched((p) => ({ ...p, contactEmail: true })),
                        className: `bg-background border-input pl-9 ${touched.contactEmail && errors.contactEmail ? "border-destructive" : ""}`,
                        "data-ocid": "company_portal.registration.email.input"
                      }
                    )
                  ] }),
                  touched.contactEmail && errors.contactEmail && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-xs text-destructive flex items-center gap-1",
                      "data-ocid": "company_portal.registration.email.field_error",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                        errors.contactEmail
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "reg_industry",
                      className: "text-sm font-medium text-foreground",
                      children: [
                        "Industry ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      id: "reg_industry",
                      value: form.industry,
                      onChange: (e) => setForm((p) => ({ ...p, industry: e.target.value })),
                      onBlur: () => setTouched((p) => ({ ...p, industry: true })),
                      className: `w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground border-input focus:outline-none focus:ring-2 focus:ring-ring ${touched.industry && errors.industry ? "border-destructive" : ""}`,
                      "data-ocid": "company_portal.registration.industry.select",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select industry…" }),
                        INDUSTRY_OPTIONS.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: i, children: i }, i))
                      ]
                    }
                  ),
                  touched.industry && errors.industry && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-xs text-destructive flex items-center gap-1",
                      "data-ocid": "company_portal.registration.industry.field_error",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                        errors.industry
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "reg_website",
                      className: "text-sm font-medium text-foreground",
                      children: [
                        "Website",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "(optional)" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Globe,
                      {
                        size: 14,
                        className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "reg_website",
                        placeholder: "https://company.com",
                        value: form.website,
                        onChange: (e) => setForm((p) => ({ ...p, website: e.target.value })),
                        className: "bg-background border-input pl-9",
                        "data-ocid": "company_portal.registration.website.input"
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 bg-muted/10 border-t border-border flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  disabled: registerMutation.isPending,
                  className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 min-w-36",
                  "data-ocid": "company_portal.registration.submit_button",
                  children: registerMutation.isPending ? "Registering…" : "Register Company"
                }
              ) })
            ]
          }
        )
      ]
    }
  );
}
function SubmitRequestTab({
  defaultCompanyName
}) {
  const submitMutation = useSubmitCompanyLeaseRequest();
  const [form, setForm] = reactExports.useState({
    companyName: defaultCompanyName,
    dataTypes: [],
    monthlyPriceCredits: "",
    durationDays: "30",
    description: "",
    targetCohortSize: "500",
    compensationPerUser: "5",
    privacyAssuranceStatement: "",
    useCase: ""
  });
  const [touched, setTouched] = reactExports.useState({});
  const [success, setSuccess] = reactExports.useState(false);
  function validate() {
    const e = {};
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
      privacyAssuranceStatement: true
    });
  }
  function handleSubmit(e) {
    e.preventDefault();
    touchAll();
    if (hasErrors) return;
    submitMutation.mutate(
      {
        companyName: form.companyName.trim(),
        dataTypes: form.dataTypes,
        monthlyPriceCredits: BigInt(
          Math.round(Number(form.monthlyPriceCredits))
        ),
        durationDays: BigInt(Number(form.durationDays)),
        description: form.description.trim(),
        targetCohortSize: BigInt(Number(form.targetCohortSize) || 500),
        compensationPerUser: BigInt(
          Math.round(Number(form.compensationPerUser) * 100)
        ),
        privacyAssuranceStatement: form.privacyAssuranceStatement.trim(),
        useCase: form.useCase.trim(),
        requestedDataTypes: form.dataTypes
      },
      {
        onSuccess: (res) => {
          if (res.__kind__ === "ok") {
            ue.success("Request submitted!", {
              description: "Cognito admins will review within 2–3 business days."
            });
            setSuccess(true);
          } else {
            ue.error("Submission failed", { description: res.err });
          }
        },
        onError: (err) => ue.error("Error", { description: err.message })
      }
    );
  }
  if (success) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        animate: { opacity: 1, scale: 1 },
        className: "max-w-md mx-auto py-12 text-center",
        "data-ocid": "company_portal.submit_request.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/30 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { size: 26, className: "text-secondary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Request Submitted!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Your data lease request is pending admin review. You'll see it in the My Requests tab once approved." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: () => setSuccess(false),
              className: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
              "data-ocid": "company_portal.submit_request.submit_another_button",
              children: "Submit Another"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      noValidate: true,
      className: "bg-card border border-border rounded-2xl overflow-hidden",
      "data-ocid": "company_portal.submit_request.form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border bg-muted/10 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 14, className: "text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Company & Request Details" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 space-y-5 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "sr_company",
                className: "text-sm font-medium text-foreground",
                children: [
                  "Company Name ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "sr_company",
                value: form.companyName,
                onChange: (e) => setForm((p) => ({ ...p, companyName: e.target.value })),
                onBlur: () => setTouched((p) => ({ ...p, companyName: true })),
                className: `bg-background border-input ${touched.companyName && errors.companyName ? "border-destructive" : ""}`,
                "data-ocid": "company_portal.submit_request.company_name.input"
              }
            ),
            touched.companyName && errors.companyName && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-xs text-destructive flex items-center gap-1",
                "data-ocid": "company_portal.submit_request.company_name.field_error",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                  errors.companyName
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "sr_usecase",
                className: "text-sm font-medium text-foreground",
                children: [
                  "Use Case ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "sr_usecase",
                placeholder: "e.g. Sleep disorder research for clinical trial",
                value: form.useCase,
                onChange: (e) => setForm((p) => ({ ...p, useCase: e.target.value })),
                onBlur: () => setTouched((p) => ({ ...p, useCase: true })),
                className: `bg-background border-input ${touched.useCase && errors.useCase ? "border-destructive" : ""}`,
                "data-ocid": "company_portal.submit_request.use_case.input"
              }
            ),
            touched.useCase && errors.useCase && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-xs text-destructive flex items-center gap-1",
                "data-ocid": "company_portal.submit_request.use_case.field_error",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                  errors.useCase
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium text-foreground", children: [
              "Data Types ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Select all categories relevant to your research." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DataTypeToggle,
              {
                options: DATA_TYPE_OPTIONS,
                selected: form.dataTypes,
                onToggle: (dt) => {
                  setForm((p) => ({
                    ...p,
                    dataTypes: p.dataTypes.includes(dt) ? p.dataTypes.filter((t) => t !== dt) : [...p.dataTypes, dt]
                  }));
                  setTouched((p) => ({ ...p, dataTypes: true }));
                }
              }
            ),
            touched.dataTypes && errors.dataTypes && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-xs text-destructive flex items-center gap-1",
                "data-ocid": "company_portal.submit_request.data_types.field_error",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                  errors.dataTypes
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border bg-muted/10 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 14, className: "text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Pricing & Cohort" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 grid grid-cols-2 gap-4 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "sr_price",
                className: "text-sm font-medium text-foreground",
                children: [
                  "Monthly Price (cr) ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "sr_price",
                type: "number",
                min: 0,
                step: 1,
                placeholder: "500",
                value: form.monthlyPriceCredits,
                onChange: (e) => setForm((p) => ({ ...p, monthlyPriceCredits: e.target.value })),
                onBlur: () => setTouched((p) => ({ ...p, monthlyPriceCredits: true })),
                className: `bg-background border-input ${touched.monthlyPriceCredits && errors.monthlyPriceCredits ? "border-destructive" : ""}`,
                "data-ocid": "company_portal.submit_request.monthly_price.input"
              }
            ),
            touched.monthlyPriceCredits && errors.monthlyPriceCredits && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-xs text-destructive flex items-center gap-1",
                "data-ocid": "company_portal.submit_request.monthly_price.field_error",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                  errors.monthlyPriceCredits
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "sr_comp",
                className: "text-sm font-medium text-foreground",
                children: "Compensation / User ($)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "sr_comp",
                type: "number",
                min: 0,
                step: 0.01,
                placeholder: "5.00",
                value: form.compensationPerUser,
                onChange: (e) => setForm((p) => ({ ...p, compensationPerUser: e.target.value })),
                className: "bg-background border-input",
                "data-ocid": "company_portal.submit_request.compensation.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "sr_duration",
                className: "text-sm font-medium text-foreground",
                children: [
                  "Duration (days) ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "sr_duration",
                type: "number",
                min: 1,
                max: 365,
                step: 1,
                placeholder: "30",
                value: form.durationDays,
                onChange: (e) => setForm((p) => ({ ...p, durationDays: e.target.value })),
                onBlur: () => setTouched((p) => ({ ...p, durationDays: true })),
                className: `bg-background border-input ${touched.durationDays && errors.durationDays ? "border-destructive" : ""}`,
                "data-ocid": "company_portal.submit_request.duration.input"
              }
            ),
            touched.durationDays && errors.durationDays && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-xs text-destructive flex items-center gap-1",
                "data-ocid": "company_portal.submit_request.duration.field_error",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                  errors.durationDays
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "sr_cohort",
                className: "text-sm font-medium text-foreground",
                children: "Target Cohort Size"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "sr_cohort",
                type: "number",
                min: 1,
                step: 1,
                placeholder: "500",
                value: form.targetCohortSize,
                onChange: (e) => setForm((p) => ({ ...p, targetCohortSize: e.target.value })),
                className: "bg-background border-input",
                "data-ocid": "company_portal.submit_request.cohort_size.input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border bg-muted/10 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14, className: "text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Use Case & Privacy" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 space-y-5 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "sr_desc",
                className: "text-sm font-medium text-foreground",
                children: [
                  "Description ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Explain how the data will be used. Users read this before opting in." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "sr_desc",
                rows: 4,
                placeholder: "Describe your research goals, methodology, and how privacy will be maintained…",
                value: form.description,
                onChange: (e) => setForm((p) => ({ ...p, description: e.target.value })),
                onBlur: () => setTouched((p) => ({ ...p, description: true })),
                className: `bg-background border-input resize-none ${touched.description && errors.description ? "border-destructive" : ""}`,
                "data-ocid": "company_portal.submit_request.description.textarea"
              }
            ),
            touched.description && errors.description && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-xs text-destructive flex items-center gap-1",
                "data-ocid": "company_portal.submit_request.description.field_error",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                  errors.description
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "sr_privacy",
                className: "text-sm font-medium text-foreground",
                children: [
                  "Privacy Assurance Statement",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "sr_privacy",
                rows: 3,
                placeholder: "State how you will protect user data and comply with privacy regulations…",
                value: form.privacyAssuranceStatement,
                onChange: (e) => setForm((p) => ({
                  ...p,
                  privacyAssuranceStatement: e.target.value
                })),
                onBlur: () => setTouched((p) => ({ ...p, privacyAssuranceStatement: true })),
                className: `bg-background border-input resize-none ${touched.privacyAssuranceStatement && errors.privacyAssuranceStatement ? "border-destructive" : ""}`,
                "data-ocid": "company_portal.submit_request.privacy_statement.textarea"
              }
            ),
            touched.privacyAssuranceStatement && errors.privacyAssuranceStatement && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-xs text-destructive flex items-center gap-1",
                "data-ocid": "company_portal.submit_request.privacy_statement.field_error",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 11 }),
                  errors.privacyAssuranceStatement
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 bg-muted/10 flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 12 }),
            "Reviewed by Cognito admins before going live"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              disabled: submitMutation.isPending,
              className: "bg-secondary text-secondary-foreground hover:bg-secondary/90 min-w-36",
              "data-ocid": "company_portal.submit_request.submit_button",
              children: submitMutation.isPending ? "Submitting…" : "Submit Request"
            }
          )
        ] })
      ]
    }
  );
}
function RenewalModal({
  request,
  onClose
}) {
  const renewalMutation = useRequestLeaseRenewal();
  const [form, setForm] = reactExports.useState({
    companyName: null,
    dataTypes: null,
    monthlyPriceCredits: String(Number(request.monthlyPriceCredits)),
    durationDays: String(Number(request.durationDays)),
    description: null
  });
  function handleSubmit(e) {
    e.preventDefault();
    renewalMutation.mutate(
      {
        originalRequestId: request.id,
        updatedCompanyName: form.companyName,
        updatedDataTypes: form.dataTypes,
        updatedMonthlyPriceCredits: form.monthlyPriceCredits ? BigInt(Math.round(Number(form.monthlyPriceCredits))) : null,
        updatedDurationDays: form.durationDays ? BigInt(Number(form.durationDays)) : null,
        updatedDescription: form.description
      },
      {
        onSuccess: (res) => {
          if (res.__kind__ === "ok") {
            ue.success("Renewal submitted!", {
              description: "New request created pending admin review."
            });
            onClose();
          } else {
            ue.error("Renewal failed", { description: res.err });
          }
        },
        onError: (err) => ue.error("Error", { description: err.message })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
      "data-ocid": "company_portal.renewal.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          className: "bg-card border border-border rounded-2xl w-full max-w-md shadow-gold-glow overflow-hidden",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground", children: "Renew Lease" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  className: "text-muted-foreground hover:text-foreground transition-colors",
                  "data-ocid": "company_portal.renewal.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "px-6 py-5 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Update terms for the renewal. Leave blank to keep existing values." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "renew_price",
                      className: "text-sm font-medium text-foreground",
                      children: "Monthly Price (cr)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "renew_price",
                      type: "number",
                      min: 0,
                      value: form.monthlyPriceCredits,
                      onChange: (e) => setForm((p) => ({
                        ...p,
                        monthlyPriceCredits: e.target.value
                      })),
                      className: "bg-background border-input",
                      "data-ocid": "company_portal.renewal.monthly_price.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "renew_duration",
                      className: "text-sm font-medium text-foreground",
                      children: "Duration (days)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "renew_duration",
                      type: "number",
                      min: 1,
                      max: 365,
                      value: form.durationDays,
                      onChange: (e) => setForm((p) => ({ ...p, durationDays: e.target.value })),
                      className: "bg-background border-input",
                      "data-ocid": "company_portal.renewal.duration.input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: onClose,
                    className: "flex-1 border-border",
                    "data-ocid": "company_portal.renewal.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    disabled: renewalMutation.isPending,
                    className: "flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90",
                    "data-ocid": "company_portal.renewal.confirm_button",
                    children: renewalMutation.isPending ? "Submitting…" : "Submit Renewal"
                  }
                )
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function LeaseStatsRow({ requestId }) {
  const { data: stats, isLoading } = useGetCompanyLeaseStats(requestId);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" });
  if (!stats)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "No stats" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
      "Accepted:",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
        fmtCredits(stats.totalAccepted),
        "/",
        fmtCredits(stats.totalUsersInvited)
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
      "Downloads:",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-medium", children: fmtCredits(stats.dataDownloadCount) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
      "Spend:",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-secondary font-medium", children: [
        fmtCredits(stats.totalSpend),
        " cr"
      ] })
    ] })
  ] });
}
function CompanyPortalPage() {
  const navigate = useNavigate();
  const { data: profile, isLoading: profileLoading } = useGetMyCompanyProfile();
  const { data: dashboard, isLoading: dashLoading } = useGetCompanyDashboard();
  const { data: invoices, isLoading: invoicesLoading } = useGetCompanyInvoices();
  const [renewingRequest, setRenewingRequest] = reactExports.useState(null);
  const [_registering, setRegistering] = reactExports.useState(false);
  const [activeTab, setActiveTab] = reactExports.useState("dashboard");
  const showRegistration = !profileLoading && !profile;
  if (profileLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen bg-background flex items-center justify-center",
        "data-ocid": "company_portal.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full border-2 border-secondary border-t-transparent animate-spin mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading company portal…" })
        ] })
      }
    );
  }
  if (showRegistration) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-screen bg-background py-12 px-4",
        "data-ocid": "company_portal.page",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, x: -8 },
              animate: { opacity: 1, x: 0 },
              className: "mb-8",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  className: "text-muted-foreground hover:text-foreground -ml-1",
                  onClick: () => navigate({ to: "/marketplace" }),
                  "data-ocid": "company_portal.back_button",
                  children: "← Back to Marketplace"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RegistrationForm, { onSuccess: () => setRegistering(false) })
        ] })
      }
    );
  }
  const requests = (dashboard == null ? void 0 : dashboard.activeRequests) ?? [];
  const allRequests = requests;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "company_portal.page", children: [
    renewingRequest && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RenewalModal,
      {
        request: renewingRequest,
        onClose: () => setRenewingRequest(null)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl px-4 py-8 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -8 },
          animate: { opacity: 1, y: 0 },
          className: "mb-8 flex items-start justify-between gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 18, className: "text-secondary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: (profile == null ? void 0 : profile.companyName) ?? "Company Portal" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: `text-xs border ${(profile == null ? void 0 : profile.status) === "active" ? "border-secondary/50 text-secondary bg-secondary/10" : (profile == null ? void 0 : profile.status) === "suspended" ? "border-destructive/50 text-destructive bg-destructive/10" : "border-accent/50 text-accent bg-accent/10"}`,
                      children: (profile == null ? void 0 : profile.status) === "active" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 10, className: "mr-1" }),
                        "Active"
                      ] }) : (profile == null ? void 0 : profile.status) === "pending_approval" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10, className: "mr-1" }),
                        "Pending Approval"
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 10, className: "mr-1" }),
                        profile == null ? void 0 : profile.status
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: profile == null ? void 0 : profile.industry })
                ] })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                className: "border-border text-muted-foreground hover:text-foreground",
                onClick: () => navigate({ to: "/marketplace" }),
                "data-ocid": "company_portal.marketplace_button",
                children: "← Marketplace"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Tabs,
        {
          value: activeTab,
          onValueChange: setActiveTab,
          className: "space-y-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsList,
              {
                className: "bg-card border border-border p-1 rounded-xl flex min-w-max",
                "data-ocid": "company_portal.tabs",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    TabsTrigger,
                    {
                      value: "dashboard",
                      "data-ocid": "company_portal.dashboard.tab",
                      children: "Dashboard"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "submit", "data-ocid": "company_portal.submit.tab", children: "Submit Request" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    TabsTrigger,
                    {
                      value: "requests",
                      "data-ocid": "company_portal.requests.tab",
                      children: "My Requests"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "leases", "data-ocid": "company_portal.leases.tab", children: "Active Leases" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    TabsTrigger,
                    {
                      value: "invoices",
                      "data-ocid": "company_portal.invoices.tab",
                      children: "Invoices"
                    }
                  )
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "dashboard", children: dashLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                className: "space-y-6",
                "data-ocid": "company_portal.dashboard.section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StatCard,
                      {
                        icon: FileText,
                        label: "Active Leases",
                        value: fmtCredits((dashboard == null ? void 0 : dashboard.activeLeaseCount) ?? 0n),
                        accent: "blue"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StatCard,
                      {
                        icon: TrendingUp,
                        label: "Total Spend",
                        value: `${fmtCredits((dashboard == null ? void 0 : dashboard.totalSpend) ?? 0n)} cr`,
                        accent: "gold"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StatCard,
                      {
                        icon: Users,
                        label: "Users Reached",
                        value: fmtCredits((dashboard == null ? void 0 : dashboard.totalUsersReached) ?? 0n),
                        accent: "blue"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StatCard,
                      {
                        icon: ChartColumn,
                        label: "Pending Invoices",
                        value: ((dashboard == null ? void 0 : dashboard.pendingInvoices) ?? []).length,
                        accent: ((dashboard == null ? void 0 : dashboard.pendingInvoices) ?? []).length > 0 ? "gold" : void 0
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-4", children: "Quick Actions" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          size: "sm",
                          className: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
                          onClick: () => setActiveTab("submit"),
                          "data-ocid": "company_portal.dashboard.new_request_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 13, className: "mr-1.5" }),
                            "New Data Request"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          size: "sm",
                          className: "border-border",
                          onClick: () => setActiveTab("invoices"),
                          "data-ocid": "company_portal.dashboard.view_invoices_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 13, className: "mr-1.5" }),
                            "View Invoices"
                          ]
                        }
                      )
                    ] })
                  ] }),
                  requests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Recent Active Requests" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: requests.slice(0, 3).map((req, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "px-5 py-4 flex items-center justify-between gap-4",
                        "data-ocid": `company_portal.dashboard.request.item.${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: req.companyName }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: req.dataTypes.slice(0, 2).join(", ") })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              className: `text-xs border flex-shrink-0 ${statusColor(req.status)}`,
                              children: req.status
                            }
                          )
                        ]
                      },
                      String(req.id)
                    )) })
                  ] })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "submit", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SubmitRequestTab, { defaultCompanyName: (profile == null ? void 0 : profile.companyName) ?? "" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "requests", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                className: "space-y-3",
                "data-ocid": "company_portal.requests.list",
                children: allRequests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center justify-center py-16 bg-card border border-border rounded-xl",
                    "data-ocid": "company_portal.requests.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 32, className: "text-muted-foreground mb-3" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No requests yet" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Submit your first data lease request to get started." })
                    ]
                  }
                ) : allRequests.map((req, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RequestRow,
                  {
                    request: req,
                    index: idx + 1,
                    onRenew: () => setRenewingRequest(req)
                  },
                  String(req.id)
                ))
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "leases", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                className: "space-y-3",
                "data-ocid": "company_portal.leases.list",
                children: requests.filter(
                  (r) => r.status === "approved" || r.status === "active"
                ).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center justify-center py-16 bg-card border border-border rounded-xl",
                    "data-ocid": "company_portal.leases.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { size: 32, className: "text-muted-foreground mb-3" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No active leases" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Submit and get a request approved to start leasing data." })
                    ]
                  }
                ) : requests.filter(
                  (r) => r.status === "approved" || r.status === "active"
                ).map((req, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ActiveLeaseRow,
                  {
                    request: req,
                    index: idx + 1,
                    onRenew: () => setRenewingRequest(req)
                  },
                  String(req.id)
                ))
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "invoices", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                "data-ocid": "company_portal.invoices.table",
                children: invoicesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-xl" }, k)) }) : (invoices ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center justify-center py-16 bg-card border border-border rounded-xl",
                    "data-ocid": "company_portal.invoices.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 32, className: "text-muted-foreground mb-3" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No invoices yet" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Invoices will appear once a lease is active." })
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/20", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Invoice" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Amount" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Platform Fee" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Net to Users" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Paid" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3" })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: (invoices ?? []).map((inv, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InvoiceRow,
                    {
                      invoice: inv,
                      index: idx + 1
                    },
                    String(inv.id)
                  )) })
                ] }) })
              }
            ) })
          ]
        }
      )
    ] })
  ] });
}
function RequestRow({
  request: req,
  index,
  onRenew
}) {
  const status = req.status;
  const isExpired = status === "expired";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4",
      "data-ocid": `company_portal.requests.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: req.companyName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `text-xs border ${statusColor(status)}`, children: status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-1", children: req.useCase || req.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              req.dataTypes.slice(0, 2).join(", "),
              req.dataTypes.length > 2 ? ` +${req.dataTypes.length - 2}` : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              fmtCredits(req.monthlyPriceCredits),
              " cr/mo"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              Number(req.durationDays),
              "d"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
          (isExpired || status === "approved") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              className: "border-secondary/40 text-secondary hover:bg-secondary/10",
              onClick: onRenew,
              "data-ocid": `company_portal.requests.renew_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 13, className: "mr-1.5" }),
                "Renew"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
            "Submitted ",
            fmtDate(req.submittedAt)
          ] })
        ] })
      ]
    }
  );
}
function ActiveLeaseRow({
  request: req,
  index,
  onRenew
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-secondary/20 rounded-xl p-5 space-y-3",
      "data-ocid": `company_portal.leases.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: req.companyName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: req.useCase || req.description.slice(0, 60) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-xs border border-secondary/50 text-secondary bg-secondary/10", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 10, className: "mr-1" }),
              "Active"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                className: "border-secondary/40 text-secondary hover:bg-secondary/10",
                onClick: onRenew,
                "data-ocid": `company_portal.leases.renew_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 12, className: "mr-1" }),
                  "Renew"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LeaseStatsRow, { requestId: req.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Duration:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
              Number(req.durationDays),
              "d"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Price:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-secondary font-medium", children: [
              fmtCredits(req.monthlyPriceCredits),
              " cr/mo"
            ] })
          ] }),
          req.approvedAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Approved:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: fmtDate(req.approvedAt) })
          ] })
        ] })
      ]
    }
  );
}
function InvoiceRow({
  invoice: inv,
  index
}) {
  const isPaid = inv.status === "paid";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "hover:bg-muted/10 transition-colors",
      "data-ocid": `company_portal.invoices.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium text-foreground", children: [
          "INV-",
          String(inv.id).padStart(4, "0")
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-secondary tabular-nums", children: [
          fmtCredits(inv.amountCharged),
          " cr"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground tabular-nums", children: [
          fmtCredits(inv.platformFee),
          " cr"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-accent tabular-nums", children: [
          fmtCredits(inv.netToUsers),
          " cr"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            className: `text-xs border ${isPaid ? "border-secondary/50 text-secondary bg-secondary/10" : "border-accent/50 text-accent bg-accent/10"}`,
            children: isPaid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 10, className: "mr-1" }),
              "Paid"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10, className: "mr-1" }),
              "Pending"
            ] })
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: fmtDate(inv.paidAt) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "p-1.5 rounded text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors",
            "aria-label": "Download invoice",
            "data-ocid": `company_portal.invoices.download_button.${index}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 })
          }
        ) })
      ]
    }
  );
}
export {
  CompanyPortalPage as default
};
