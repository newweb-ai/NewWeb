import React from 'react';
import { ArrowLeft, Cookie, Mail, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import {
  ACTUAL_STORAGE_INVENTORY,
  BUSINESS_CONTACT,
  LAST_UPDATED_DATE,
  LegalPageSlug,
} from '../data/legalContent';

interface LegalPagesProps {
  page: LegalPageSlug;
  onBackHome: () => void;
  onNavigateLegal: (slug: LegalPageSlug) => void;
  onOpenCookieSettings: () => void;
}

const LEGAL_NAV: { slug: LegalPageSlug; label: string }[] = [
  { slug: 'privacy-policy', label: 'Privacy Policy' },
  { slug: 'terms-and-conditions', label: 'Terms & Conditions' },
  { slug: 'cookie-policy', label: 'Cookie Policy' },
  { slug: 'refund-policy', label: 'Refund & Cancellation Policy' },
];

export const LegalPages: React.FC<LegalPagesProps> = ({
  page,
  onBackHome,
  onNavigateLegal,
  onOpenCookieSettings,
}) => {
  return (
    <section
      aria-labelledby="legal-page-title"
      className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 relative z-10"
    >
      <div className="max-w-4xl mx-auto">
        {/* Top Back Navigation & Document Switcher */}
        <div className="mb-8 flex flex-col gap-4">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#6257FF] dark:text-[#A5B4FC] hover:text-[#4F46E5] dark:hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Homepage</span>
            </button>
          </div>

          <nav
            aria-label="Legal documents navigation"
            className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xs"
          >
            {LEGAL_NAV.map((item) => {
              const isActive = item.slug === page;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigateLegal(item.slug)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#6257FF] text-white shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Document Surface */}
        <article className="rounded-3xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/85 dark:border-slate-800 shadow-xl shadow-[#6257FF]/5 dark:shadow-black/35 p-6 sm:p-10 lg:p-12">
          <header className="pb-6 mb-8 border-b border-slate-200/80 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
              <span>NewWeb Legal &amp; Transparency</span>
              <span aria-hidden="true">·</span>
              <span>Last Updated: {LAST_UPDATED_DATE}</span>
            </div>

            <h1
              id="legal-page-title"
              className="font-display text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight text-balance"
            >
              {page === 'privacy-policy' && 'Privacy Policy'}
              {page === 'terms-and-conditions' && 'Terms & Conditions'}
              {page === 'cookie-policy' && 'Cookie Policy'}
              {page === 'refund-policy' && 'Refund & Cancellation Policy'}
            </h1>
          </header>

          {page === 'privacy-policy' && (
            <PrivacyPolicyBody
              onNavigateLegal={onNavigateLegal}
              onOpenCookieSettings={onOpenCookieSettings}
            />
          )}
          {page === 'terms-and-conditions' && (
            <TermsAndConditionsBody onNavigateLegal={onNavigateLegal} />
          )}
          {page === 'cookie-policy' && (
            <CookiePolicyBody
              onNavigateLegal={onNavigateLegal}
              onOpenCookieSettings={onOpenCookieSettings}
            />
          )}
          {page === 'refund-policy' && (
            <RefundPolicyBody onNavigateLegal={onNavigateLegal} />
          )}

          {/* Shared Business Identity & Privacy Contact Footer Box */}
          <footer className="mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
              Business &amp; Privacy Contact Details
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5">
              <div>
                <dt className="font-bold text-slate-900 dark:text-white mb-0.5">
                  Operating Brand / Legal Entity
                </dt>
                <dd>
                  {BUSINESS_CONTACT.brandName} —{' '}
                  <span className="text-slate-600 dark:text-slate-400">
                    {BUSINESS_CONTACT.legalEntityNotice}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-slate-900 dark:text-white mb-0.5">
                  Privacy &amp; Support Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${BUSINESS_CONTACT.supportEmail}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline underline-offset-2"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{BUSINESS_CONTACT.supportEmail}</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-slate-900 dark:text-white mb-0.5">
                  Registered / Business Address
                </dt>
                <dd className="text-slate-600 dark:text-slate-400">
                  {BUSINESS_CONTACT.registeredAddressNotice}
                </dd>
              </div>
              <div>
                <dt className="font-bold text-slate-900 dark:text-white mb-0.5">
                  WhatsApp Contact
                </dt>
                <dd className="text-slate-600 dark:text-slate-400">
                  {BUSINESS_CONTACT.whatsappNotice}
                </dd>
              </div>
            </dl>
          </footer>
        </article>
      </div>
    </section>
  );
};

const PrivacyPolicyBody: React.FC<{
  onNavigateLegal: (slug: LegalPageSlug) => void;
  onOpenCookieSettings: () => void;
}> = ({ onNavigateLegal, onOpenCookieSettings }) => (
  <div className="space-y-7 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
    <p>
      This Privacy Policy explains in plain English what personal information NewWeb collects when you visit our website or contact us, how we handle it based on our current technical implementation, and what rights you may have depending on where you are located (including India, the United States, and other regions).
    </p>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        1. Information We Collect &amp; Current Website Behaviour
      </h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Enquiry &amp; Free Demo Form Details:</strong> When you fill out our <em>Book Your Free Demo</em> form, we ask for your full name, email address, and service interest (required), plus optional details you choose to share such as business name, country, WhatsApp number, preferred contact method, target timeline, visual preferences, reference links, estimated budget, and project notes.
          <span className="block mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            <em>Current technical note:</em> The website frontend currently validates and previews your enquiry locally in your browser (without sending submissions to an automated backend database) and allows you to send the summary directly via your email client until server-side enquiry routing is configured.
          </span>
        </li>
        <li>
          <strong>Direct Email &amp; WhatsApp Communications:</strong> If you email{' '}
          <a
            href={`mailto:${BUSINESS_CONTACT.supportEmail}`}
            className="text-[#6257FF] dark:text-[#A5B4FC] underline"
          >
            {BUSINESS_CONTACT.supportEmail}
          </a>{' '}
          or choose to message us via the WhatsApp widget, we receive the contact details and messages you send through those channels.
        </li>
        <li>
          <strong>On-Site AI Assistant Preview:</strong> Our interactive AI Assistant widget currently uses local browser responses to answer common questions about our services. It does not transmit your chat messages to external AI servers unless a server-side AI integration is later enabled. Please do not enter sensitive personal, financial, or health information into the chat widget.
        </li>
        <li>
          <strong>Browser Storage &amp; Technical Requests:</strong> We store your Light/Dark mode choice (<code>newweb-theme</code>) and cookie consent choice (<code>newweb-cookie-consent</code>) in your browser&apos;s localStorage. Standard web hosting logs and Google Fonts CDN requests may process your IP address and browser user-agent as part of delivering the webpage.
        </li>
      </ul>
    </section>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        2. Why We Collect Information &amp; How We Use It
      </h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>To understand your project goals, prepare a free website demo or consultation, and communicate with you about your enquiry.</li>
        <li>To deliver, maintain, or hand over website projects when you choose to work with us.</li>
        <li>To send occasional updates or marketing messages <strong>only</strong> if you separately and actively opt in (optional marketing consent is never pre-checked or required to submit an enquiry).</li>
        <li>To remember your accessibility/theme settings and record your cookie consent decision.</li>
      </ul>
    </section>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        3. Service Providers &amp; Third-Party Disclosures
      </h2>
      <p>
        We do not sell your personal information. Depending on how you interact with the website, the following third-party services may process technical or communication data:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Google Fonts (Google LLC):</strong> Our webpage loads the <em>Outfit</em> and <em>Plus Jakarta Sans</em> fonts from Google Fonts servers, which receives your browser&apos;s IP address and request headers.
        </li>
        <li>
          <strong>WhatsApp (Meta Platforms):</strong> Clicking &ldquo;Continue to WhatsApp&rdquo; opens WhatsApp externally in a new tab. Messages sent there are governed by WhatsApp&apos;s own Privacy Policy and terms.
        </li>
        <li>
          <strong>LinkedIn:</strong> Clicking our social link navigates externally to LinkedIn, subject to LinkedIn&apos;s privacy practices.
        </li>
        <li>
          <strong>Hosting &amp; Email Providers:</strong> Standard cloud hosting infrastructure serves this site, and business email providers process messages you send to our email address.
        </li>
      </ul>
    </section>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        4. Data Retention &amp; How Deletion Requests Work
      </h2>
      <p>
        We aim to retain enquiry records and project communications only for as long as needed to respond to your request, manage an active client relationship, or satisfy legitimate tax, accounting, or legal obligations. Exact fixed retention timeframes for enquiry inbox threads and project backups are currently pending final internal confirmation by NewWeb management.
      </p>
      <div className="rounded-2xl bg-[#F8FAFF] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 p-5 space-y-2">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          How to Request Access, Correction, or Deletion
        </h3>
        <p className="text-xs sm:text-sm">
          Because enquiry emails and WhatsApp conversations are handled directly by our team rather than a self-serve account database, deletion requests are processed manually:
        </p>
        <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm">
          <li>
            Email{' '}
            <a
              href={`mailto:${BUSINESS_CONTACT.supportEmail}?subject=Privacy%20%2F%20Data%20Deletion%20Request`}
              className="font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline"
            >
              {BUSINESS_CONTACT.supportEmail}
            </a>{' '}
            from the address you used to contact us, with the subject line <strong>&ldquo;Privacy / Data Deletion Request&rdquo;</strong>.
          </li>
          <li>Tell us whether you want to access, correct, or delete your information.</li>
          <li>We may ask to verify your identity before deleting records so someone else cannot erase your data.</li>
          <li>We will remove eligible records from our active email and project folders, while noting any records that must be kept temporarily for statutory tax/accounting laws or encrypted system backups until those backups rotate.</li>
        </ol>
      </div>
    </section>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        5. Withdrawing Consent &amp; Cookie Controls
      </h2>
      <p>
        You may withdraw consent for optional marketing communications at any time by replying &ldquo;Unsubscribe&rdquo; or emailing{' '}
        <a href={`mailto:${BUSINESS_CONTACT.supportEmail}`} className="text-[#6257FF] dark:text-[#A5B4FC] underline">
          {BUSINESS_CONTACT.supportEmail}
        </a>
        . You can update or withdraw optional cookie preferences anytime using the button below or the <strong>Cookie Settings</strong> link in our footer, or read our{' '}
        <button
          type="button"
          onClick={() => onNavigateLegal('cookie-policy')}
          className="font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline cursor-pointer"
        >
          Cookie Policy
        </button>
        .
      </p>
      <button
        type="button"
        onClick={onOpenCookieSettings}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-[#6257FF] dark:text-[#A5B4FC] bg-[#EAF2FF] dark:bg-indigo-950/75 border border-[#6257FF]/25 dark:border-indigo-500/35 hover:bg-[#dce8ff] cursor-pointer"
      >
        <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Open Cookie Settings</span>
      </button>
    </section>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        6. Security Safeguards
      </h2>
      <p>
        Our website is served over HTTPS encryption in transit. We limit collection to information genuinely needed to respond to enquiries and design your website. No internet transmission or storage method is completely risk-free; please avoid sending passwords, payment card details, or sensitive government ID numbers through initial enquiry forms.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        7. Regional &amp; International Data Rights
      </h2>
      <p>
        Depending on your location and whether statutory applicability thresholds apply to a particular transaction:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>India (DPDP Act, 2023 &amp; Rules, 2025):</strong> Where applicable as provisions enter into force, Data Principals have rights to access summaries of personal data processed, request correction/updating/erasure, withdraw consent, nominate a representative, and contact our designated grievance/privacy contact.
        </li>
        <li>
          <strong>United States:</strong> Applicable US state privacy laws (for residents of covered states where statutory thresholds apply) and federal consumer protection standards govern honest notices, opt-out rights, and marketing transparency. NewWeb does not sell personal information.
        </li>
        <li>
          <strong>European Economic Area / UK (GDPR &amp; ePrivacy):</strong> Where applicable to visitors in the EEA or UK, you may have rights of access, rectification, erasure, restriction, portability, objection, and the right to lodge a complaint with your local data protection authority.
        </li>
      </ul>
    </section>
  </div>
);

const TermsAndConditionsBody: React.FC<{
  onNavigateLegal: (slug: LegalPageSlug) => void;
}> = ({ onNavigateLegal }) => (
  <div className="space-y-7 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
    <p>
      These Terms &amp; Conditions outline the general rules for using the NewWeb website and explain how our free website demo and project engagement process works. Specific project pricing, milestones, and deliverables are confirmed separately in a written project proposal before paid work begins.
    </p>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        1. Use of This Website
      </h2>
      <p>
        You may browse this website for informational purposes and submit genuine business enquiries. You agree not to misuse the site, attempt unauthorized access, scrape content automatically in a disruptive manner, or submit false or harmful information.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        2. Free Consultation &amp; Free Website Demo Offer
      </h2>
      <p>
        When you request a free consultation or demo, we discuss your goals and create an initial website design demo at no charge. There is no fee for the initial demo, and you pay only if you like the demo and decide to proceed with building your website. Submitting an enquiry does not obligate you to purchase any service.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        3. Project Approval, Scope, Pricing &amp; Additional Work
      </h2>
      <p>
        Before full development starts, we agree on the project scope, cost, and what is included. Any requests outside the agreed scope (such as new pages, extra integrations, or additional services) are quoted and approved separately before we carry them out. Final payment schedules and deposit terms are confirmed in writing for each project. See also our{' '}
        <button
          type="button"
          onClick={() => onNavigateLegal('refund-policy')}
          className="font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline cursor-pointer"
        >
          Refund &amp; Cancellation Policy
        </button>
        .
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        4. Client Responsibilities
      </h2>
      <p>
        Smooth project delivery relies on timely collaboration. Clients are responsible for providing accurate business text, images, logos, domain/hosting credentials where applicable, and timely feedback or approvals, as well as confirming they have legal permission to use any content they supply.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        5. Ownership, Handover &amp; Optional Maintenance
      </h2>
      <p>
        Upon agreed project completion and payment, you own your website. We include one month of free post-launch maintenance to help with adjustments and questions. Maintenance after that period is completely optional — there is no forced maintenance or lock-in. If you decide not to continue with our maintenance services, we provide a complete backup of your website and its files so you can manage it yourself or move to another team.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        6. Intellectual Property &amp; Third-Party Assets
      </h2>
      <p>
        Unapproved initial demo concepts that a client decides not to proceed with remain NewWeb&apos;s property unless separately transferred. Completed websites may incorporate open-source libraries, third-party fonts, or licensed software/plugins, which remain governed by their respective third-party licenses.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        7. CA &amp; Business Services Note
      </h2>
      <p>
        Descriptions of CA &amp; Business Services on this website are general informational summaries and do not constitute formal tax, accounting, or legal advice. Any tax or incorporation engagement is subject to separate formal engagement terms with the independent CA practice.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        8. Limitation of Liability &amp; Governing Law
      </h2>
      <p>
        Subject to mandatory rights that cannot be excluded under applicable law, this informational website is provided &ldquo;as is&rdquo; without implied warranties of uninterrupted availability or specific business outcomes (such as search rankings or sales volume).
      </p>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        <strong>Governing Law &amp; Dispute Resolution:</strong> {BUSINESS_CONTACT.governingLawNotice}
      </p>
    </section>
  </div>
);

const CookiePolicyBody: React.FC<{
  onNavigateLegal: (slug: LegalPageSlug) => void;
  onOpenCookieSettings: () => void;
}> = ({ onNavigateLegal, onOpenCookieSettings }) => (
  <div className="space-y-7 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
    <p>
      This Cookie Policy explains what cookies and browser storage technologies NewWeb genuinely uses right now, what stays disabled without consent, and how you can manage your choices.
    </p>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        1. What Are Cookies &amp; Browser Storage?
      </h2>
      <p>
        Cookies are small text files stored in your browser, and browser <code>localStorage</code> works similarly to remember preferences on your device across page loads.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        2. Verified Technologies Actually Used on NewWeb
      </h2>
      <p>
        Based on our inspection of this website, only the following strictly necessary first-party browser storage keys are active:
      </p>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
              <th className="py-3 px-4 font-bold">Key / Name</th>
              <th className="py-3 px-4 font-bold">Category</th>
              <th className="py-3 px-4 font-bold">Purpose</th>
              <th className="py-3 px-4 font-bold">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {ACTUAL_STORAGE_INVENTORY.map((row) => (
              <tr key={row.name}>
                <td className="py-3 px-4 font-mono text-xs text-slate-900 dark:text-slate-100 whitespace-nowrap">
                  {row.name}
                  <span className="block text-[11px] font-sans text-slate-500 dark:text-slate-400">
                    {row.storageType}
                  </span>
                </td>
                <td className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-300">
                  {row.category}
                </td>
                <td className="py-3 px-4">{row.purpose}</td>
                <td className="py-3 px-4">{row.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        3. Analytics, Performance &amp; Marketing Cookies
      </h2>
      <p>
        Currently, <strong>no analytics cookies</strong> (such as Google Analytics) and <strong>no marketing or advertising pixels</strong> (such as Meta Pixel) are installed on this website. If optional analytics or marketing tools are introduced later, they are blocked by default unless and until you actively consent through our cookie banner or Cookie Settings.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        4. Third-Party Services &amp; External Connections
      </h2>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong>Google Fonts:</strong> Font files are fetched from Google&apos;s font CDN (<code>fonts.googleapis.com</code> / <code>fonts.gstatic.com</code>) when rendering typography.
        </li>
        <li>
          <strong>WhatsApp &amp; LinkedIn Links:</strong> External links to WhatsApp and LinkedIn only trigger if you click them; those external platforms may set their own cookies on their domains.
        </li>
      </ul>
    </section>

    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        5. How to Change or Withdraw Your Preferences
      </h2>
      <p>
        You can change or withdraw your consent anytime using the button below or the <strong>Cookie Settings</strong> link in the footer, or clear browser storage through your browser settings. For more on how we handle personal data, see our{' '}
        <button
          type="button"
          onClick={() => onNavigateLegal('privacy-policy')}
          className="font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline cursor-pointer"
        >
          Privacy Policy
        </button>
        .
      </p>
      <button
        type="button"
        onClick={onOpenCookieSettings}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] shadow-sm cursor-pointer"
      >
        <Cookie className="w-4 h-4" aria-hidden="true" />
        <span>Manage Cookie Settings</span>
      </button>
    </section>
  </div>
);

const RefundPolicyBody: React.FC<{
  onNavigateLegal: (slug: LegalPageSlug) => void;
}> = ({ onNavigateLegal }) => (
  <div className="space-y-7 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
    <p>
      Our working model is built around clarity before you spend money. Here is how our free demo stage, project cancellations, and refund enquiries work.
    </p>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        1. Free Website Demo — Pay Only If You Love It
      </h2>
      <p>
        Requesting a consultation and viewing your initial website design demo is completely free. If you decide not to go ahead after reviewing your free demo, you simply tell us you do not wish to proceed — no payment is required and no refund is needed.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        2. Cancellation After Project Approval &amp; Work Commencement
      </h2>
      <p>
        Paid work starts only after you approve the demo and confirm your project scope and pricing in writing. Because custom design and engineering time is allocated once a project begins:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Milestone &amp; Completed-Work Handling:</strong> Payments, milestone schedules, cancellation notice periods, and how completed work or approved additional services are accounted for are governed by the written project agreement/proposal confirmed before work begins.
        </li>
        <li>
          <strong>Standardised Refund Terms (Confirmation Pending):</strong> Standardized company-wide refund percentages, non-refundable deposit rules (if any), and cancellation timelines across jurisdictions have not yet been finalized in a published schedule and are{' '}
          <span className="font-semibold text-slate-900 dark:text-white">
            [To be confirmed by NewWeb prior to taking online payments]
          </span>
          . Until confirmed in your signed proposal, no unapproved blanket &ldquo;no-refund&rdquo; policy or automatic refund guarantee is implied.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        3. Optional Maintenance &amp; Additional Services
      </h2>
      <p>
        The first month of post-launch maintenance is included free of charge. Ongoing maintenance after that month is optional, and third-party costs (such as domain registrars, third-party hosting, or paid plugins purchased in your name) follow the respective third-party provider&apos;s billing and refund rules. See also our{' '}
        <button
          type="button"
          onClick={() => onNavigateLegal('terms-and-conditions')}
          className="font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline cursor-pointer"
        >
          Terms &amp; Conditions
        </button>
        .
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
        4. How to Contact Us Regarding Cancellation or a Refund
      </h2>
      <p>
        If you wish to cancel an engagement or discuss a billing or refund request, please email{' '}
        <a
          href={`mailto:${BUSINESS_CONTACT.supportEmail}?subject=Billing%20%2F%20Refund%20Enquiry`}
          className="font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline"
        >
          {BUSINESS_CONTACT.supportEmail}
        </a>{' '}
        with your project name and payment reference so our team can review your agreement and respond.
      </p>
    </section>
  </div>
);
