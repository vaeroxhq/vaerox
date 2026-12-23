import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Check, Copy, ExternalLink, Mail, Send, Info } from "lucide-react";
import { BRAND } from "@/lib/gtm-data";
import { SERVICES } from "@/lib/services-data";
import { PageHeader, SectionShell } from "@/components/section/section-bits";
import { Breadcrumbs } from "@/components/doc/breadcrumbs";

const searchSchema = z.object({
  offer: z.string().optional(),
});

export const Route = createFileRoute("/contact")({
  validateSearch: (search) => searchSchema.parse(search),
  head: () => ({
    meta: [
      { title: "Contact — Start a GTM Systems Conversation | VÆRØX" },
      {
        name: "description",
        content:
          "Contact VÆRØX to request a GTM Systems Audit, scope account intelligence or outbound automation, or discuss fractional GTM engineering.",
      },
      { property: "og:title", content: "Contact — VÆRØX" },
      {
        property: "og:description",
        content:
          "Send a structured GTM brief directly to vaeroxhq@gmail.com. No third-party form broker.",
      },
      { property: "og:url", content: `${BRAND.domain}/contact` },
    ],
    links: [{ rel: "canonical", href: `${BRAND.domain}/contact` }],
  }),
  component: ContactPage,
});

const OFFER_OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.slug, label: `${s.code} · ${s.name}` })),
  { value: "general-gtm", label: "General GTM Systems Enquiry" },
];

const ROLE_OPTIONS = [
  "Founder / Co-founder / CEO",
  "CTO / Engineering Lead",
  "Head of Growth / Marketing",
  "Head of Sales",
  "Revenue Operations / GTM Lead",
  "Agency / Consultancy Partner",
  "Other",
];

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  company: z.string().trim().min(2, "Please enter your company name."),
  email: z.string().trim().email("Please enter a valid work email address."),
  website: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const normalized = val.startsWith("http") ? val : `https://${val}`;
          new URL(normalized);
          return val.includes(".");
        } catch {
          return false;
        }
      },
      { message: "Please enter a valid company website or leave blank." },
    ),
  role: z.string().trim().min(1, "Please select your role."),
  helpWith: z.string().trim().min(1, "Please select what you need help with."),
  tools: z.string().trim().optional(),
  problem: z
    .string()
    .trim()
    .min(20, "Please describe the current workflow or bottleneck (at least 20 characters)."),
});

type FormValues = {
  name: string;
  company: string;
  email: string;
  website: string;
  role: string;
  helpWith: string;
  tools: string;
  problem: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

function ContactPage() {
  const { offer } = Route.useSearch();
  const initialOffer = OFFER_OPTIONS.some((o) => o.value === offer)
    ? (offer as string)
    : "gtm-systems-audit";

  const [values, setValues] = useState<FormValues>({
    name: "",
    company: "",
    email: "",
    website: "",
    role: ROLE_OPTIONS[0],
    helpWith: initialOffer,
    tools: "",
    problem: "",
  });

  useEffect(() => {
    if (offer && OFFER_OPTIONS.some((o) => o.value === offer)) {
      setValues((prev) => ({ ...prev, helpWith: offer }));
    }
  }, [offer]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<{
    href: string;
    subject: string;
    body: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactFormSchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormValues;
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    const offerLabel =
      OFFER_OPTIONS.find((o) => o.value === values.helpWith)?.label ?? values.helpWith;
    const subject = `[VÆRØX GTM Enquiry] ${values.company} — ${offerLabel}`;
    const body = [
      `Name: ${values.name}`,
      `Company: ${values.company}`,
      `Work Email: ${values.email}`,
      `Website: ${values.website || "Not provided"}`,
      `Role: ${values.role}`,
      `Area of Help: ${offerLabel}`,
      `Current Tools: ${values.tools || "Not specified"}`,
      "",
      "Problem / Current Workflow:",
      values.problem,
    ].join("\n");

    const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.dispatchEvent(
      new CustomEvent("vaerox:metric", { detail: { page: "/contact", event: "brief_prepared" } }),
    );
    setPreparedMailto({ href: mailtoHref, subject, body });
    setCopied(false);

    // Open user's email client with the prefilled brief
    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    if (!preparedMailto) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${BRAND.email}\nSubject: ${preparedMailto.subject}\n\n${preparedMailto.body}`,
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SectionShell>
      <Breadcrumbs items={[{ label: "VÆRØX", to: "/" }, { label: "Contact" }]} />

      <PageHeader
        section="§ · Contact"
        title="Start a conversation."
        summary="Show us how your prospecting, research, outbound, or CRM workflow operates today. Share the details below to compose a structured brief directly to VÆRØX."
        meta={[
          { label: "Direct Email", value: BRAND.email },
          { label: "Focus", value: "GTM Systems Engineering" },
          { label: "Submission", value: "Prefilled Email Flow" },
          { label: "Location", value: "Remote · Worldwide" },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-px bg-line-1 hairline">
        {/* Left: Validated Email-Based Enquiry Builder */}
        <div className="bg-canvas p-6 md:p-8">
          <div className="mb-6 pb-5 hairline-b">
            <h2 className="text-heading-m text-text-1">Project & Audit Brief</h2>
            <p className="mt-1.5 text-body-s text-text-2">
              This site does not run a hidden backend or third-party CRM form broker. Submitting
              validates your brief and opens a prefilled email to{" "}
              <span className="font-mono text-text-1">{BRAND.email}</span> in your email app (with
              one-click copy if you use webmail).
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Name" required error={errors.name}>
                <input
                  type="text"
                  value={values.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Alex Rivera"
                  autoComplete="name"
                  className={inputClass(Boolean(errors.name))}
                />
              </Field>

              <Field label="Company" required error={errors.company}>
                <input
                  type="text"
                  value={values.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  placeholder="Acme DevTools"
                  autoComplete="organization"
                  className={inputClass(Boolean(errors.company))}
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Work email" required error={errors.email}>
                <input
                  type="email"
                  value={values.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="alex@company.com"
                  autoComplete="email"
                  className={inputClass(Boolean(errors.email))}
                />
              </Field>

              <Field label="Website" error={errors.website}>
                <input
                  type="url"
                  value={values.website}
                  onChange={(e) => updateField("website", e.target.value)}
                  placeholder="https://company.com"
                  autoComplete="url"
                  className={inputClass(Boolean(errors.website))}
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Role" required error={errors.role}>
                <select
                  value={values.role}
                  onChange={(e) => updateField("role", e.target.value)}
                  className={inputClass(Boolean(errors.role))}
                >
                  {ROLE_OPTIONS.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="What do you need help with?" required error={errors.helpWith}>
                <select
                  value={values.helpWith}
                  onChange={(e) => updateField("helpWith", e.target.value)}
                  className={inputClass(Boolean(errors.helpWith))}
                >
                  {OFFER_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Current tools (if relevant)" error={errors.tools}>
              <input
                type="text"
                value={values.tools}
                onChange={(e) => updateField("tools", e.target.value)}
                placeholder="e.g. HubSpot or Attio, Clay, Apollo, Smartlead, Python scripts, spreadsheets"
                className={inputClass(Boolean(errors.tools))}
              />
            </Field>

            <Field label="Brief description of the problem" required error={errors.problem}>
              <textarea
                rows={5}
                value={values.problem}
                onChange={(e) => updateField("problem", e.target.value)}
                placeholder="How does prospecting or RevOps work today, who is your ICP, and where is time or data quality breaking?"
                className={`${inputClass(Boolean(errors.problem))} resize-y min-h-[120px]`}
              />
            </Field>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Open email draft</span>
              </button>

              <span className="text-caption text-text-3 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Opens your mail client with no hidden storage</span>
              </span>
            </div>
          </form>

          {/* Honest Post-Validation Email Package */}
          {preparedMailto && (
            <div
              role="status"
              className="mt-8 hairline border-signal-border bg-signal-dim p-5 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-overline text-signal">
                    Draft ready. Send it in your email app. Nothing has been sent here.
                  </div>
                  <p className="mt-1 text-body-s text-text-1">
                    Your brief has been formatted for{" "}
                    <span className="font-mono">{BRAND.email}</span>. If your mail app didn&apos;t
                    open automatically, copy the text below or click the direct mail link.
                  </p>
                </div>
              </div>

              <pre className="p-4 hairline bg-canvas text-caption font-mono text-text-2 whitespace-pre-wrap break-words overflow-x-auto">
                {`To: ${BRAND.email}\nSubject: ${preparedMailto.subject}\n\n${preparedMailto.body}`}
              </pre>

              <div className="flex flex-wrap gap-3">
                <a
                  href={preparedMailto.href}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-signal text-signal-ink hover:bg-signal-hover text-button transition-micro"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm hairline bg-canvas hover:bg-raised text-button text-text-1 transition-micro cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-signal" aria-hidden="true" />
                      <span>Copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy brief text</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Direct Channels & What Happens Next */}
        <aside className="bg-surface/40 p-6 md:p-8 space-y-8">
          <div>
            <h2 className="text-overline text-signal mb-4">Direct Channels</h2>
            <ul className="hairline bg-canvas divide-y divide-line-1">
              <li className="p-4">
                <div className="text-overline text-text-3">Email</div>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 font-mono text-body-s text-text-1 hover:text-signal break-all"
                >
                  <Mail className="w-4 h-4 text-signal shrink-0" aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
              </li>

              <li className="p-4">
                <div className="text-overline text-text-3">LinkedIn</div>
                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 font-mono text-body-s text-text-1 hover:text-signal"
                >
                  <span>linkedin.com/company/vaerox</span>
                  <ExternalLink className="w-3.5 h-3.5 text-text-3" aria-hidden="true" />
                </a>
              </li>

              <li className="p-4">
                <div className="text-overline text-text-3">GitHub Organization</div>
                <a
                  href={BRAND.githubOrg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 font-mono text-body-s text-text-1 hover:text-signal"
                >
                  <span>github.com/vaeroxhq</span>
                  <ExternalLink className="w-3.5 h-3.5 text-text-3" aria-hidden="true" />
                </a>
              </li>

              <li className="p-4">
                <div className="text-overline text-text-3">Public GTM Prototype</div>
                <a
                  href={BRAND.prototypeRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 font-mono text-body-s text-text-1 hover:text-signal"
                >
                  <span>vidorc/autonomous-gtm-engine</span>
                  <ExternalLink className="w-3.5 h-3.5 text-text-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-overline text-text-3 mb-4">What Happens After You Write</h2>
            <ol className="hairline bg-canvas divide-y divide-line-1">
              {[
                [
                  "01",
                  "We review your current setup",
                  "Every enquiry is read directly—no automated sales sequences or SDR qualification gates.",
                ],
                [
                  "02",
                  "Follow-up questions or call",
                  "If an audit or build makes sense, we reply with targeted technical questions or coordinate a conversation.",
                ],
                [
                  "03",
                  "Clear architecture & scope",
                  "You receive a concrete proposal scoped around your real stack, deliverables, and ownership plan.",
                ],
              ].map(([num, title, desc]) => (
                <li key={num} className="p-4 grid grid-cols-[36px_1fr] gap-3">
                  <span className="font-mono text-metadata text-signal">{num}</span>
                  <div>
                    <div className="text-body-s font-medium text-text-1">{title}</div>
                    <p className="mt-1 text-caption text-text-2">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}

function inputClass(hasError: boolean) {
  return `w-full px-3.5 py-2.5 rounded-sm bg-surface/60 text-body-s text-text-1 placeholder:text-text-3 hairline ${
    hasError ? "border-danger" : "border-line-1"
  }`;
}

function Field({
  label,
  required = false,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-overline text-text-2 mb-2">
        {label}
        {required && <span className="text-signal ml-1">*</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-caption text-danger">{error}</span>}
    </label>
  );
}
