import React, { useEffect, useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Send,
  Mail,
  Copy,
  Check,
} from 'lucide-react';
import { DemoFormData } from '../types';
import { BUSINESS_CONTACT, LegalPageSlug } from '../data/legalContent';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateLegal?: (slug: LegalPageSlug) => void;
}

const INITIAL_FORM: DemoFormData = {
  fullName: '',
  email: '',
  businessName: '',
  country: '',
  whatsappNumber: '',
  preferredContact: '',
  projectType: [],
  targetTimeline: '',
  designPreference: '',
  referenceLinks: '',
  estimatedBudget: '',
  additionalNotes: '',
};

export const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  onClose,
  onNavigateLegal,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<DemoFormData>(INITIAL_FORM);
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false);
  const [marketingOptIn, setMarketingOptIn] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalSteps = 6;
  const stepLabels = [
    'Contact Information',
    'Project Details',
    'Design Preferences',
    'Budget Estimate',
    'Additional Information',
    'Review & Consent',
  ];

  const validateCurrentStep = () => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.email.trim()) {
        newErrors.email = 'Email address is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Please provide a valid email address';
      }
      if (!formData.country.trim()) newErrors.country = 'Country is required';
      if (formData.preferredContact === 'WhatsApp' && !formData.whatsappNumber.trim()) {
        newErrors.whatsappNumber =
          'WhatsApp number is required when WhatsApp is selected as preferred contact';
      }
    }

    if (currentStep === 2) {
      if (formData.projectType.length === 0) {
        newErrors.projectType = 'Please select at least one service';
      }
    }

    if (currentStep === 6) {
      if (!privacyAccepted) {
        newErrors.privacyAccepted =
          'Please confirm you have read the Privacy Policy so we can process your enquiry';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setErrors({});
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkipToReview = () => {
    if (currentStep === 1 && !validateCurrentStep()) return;
    setErrors({});
    setCurrentStep(totalSteps);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const toggleProjectType = (type: string) => {
    if (formData.projectType.includes(type)) {
      setFormData({
        ...formData,
        projectType: formData.projectType.filter((t) => t !== type),
      });
    } else {
      setFormData({
        ...formData,
        projectType: [...formData.projectType, type],
      });
    }
  };

  const buildEmailParts = () => {
    const subject = `Free Website Demo Request - ${formData.businessName || formData.fullName}`;
    const body = [
      `Name: ${formData.fullName}`,
      `Email: ${formData.email}`,
      `Business: ${formData.businessName || 'Not provided'}`,
      `Country: ${formData.country}`,
      `Preferred Contact: ${formData.preferredContact || 'Not provided'}`,
      `WhatsApp: ${formData.whatsappNumber || 'Not provided'}`,
      `Services: ${formData.projectType.join(', ') || 'Not provided'}`,
      `Target Timeline: ${formData.targetTimeline || 'Not provided'}`,
      `Style Direction: ${formData.designPreference || 'Not provided'}`,
      `Reference Links: ${formData.referenceLinks || 'Not provided'}`,
      `Estimated Budget: ${formData.estimatedBudget || 'Not provided'}`,
      `Optional Marketing Updates: ${marketingOptIn ? 'Yes' : 'No'}`,
      `Notes: ${formData.additionalNotes || 'None'}`,
    ].join('\n');
    return { subject, body };
  };

  const buildMailtoHref = () => {
    const { subject, body } = buildEmailParts();
    return `mailto:${BUSINESS_CONTACT.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const buildGmailHref = () => {
    const { subject, body } = buildEmailParts();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(BUSINESS_CONTACT.supportEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDetails = async () => {
    const { subject, body } = buildEmailParts();
    const text = `To: ${BUSINESS_CONTACT.supportEmail}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in non-secure context
    }
  };

  const resetAndClose = () => {
    setIsSubmitted(false);
    setCopied(false);
    setCurrentStep(1);
    setFormData(INITIAL_FORM);
    setPrivacyAccepted(false);
    setMarketingOptIn(false);
    setErrors({});
    onClose();
  };

  const openPrivacyPolicy = () => {
    if (onNavigateLegal) {
      onClose();
      onNavigateLegal('privacy-policy');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 dark:bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#6257FF] to-[#A855F7] text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="demo-modal-title"
                className="font-display text-base font-bold text-slate-900 dark:text-white"
              >
                Book Your Free Demo
              </h2>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">
                Free consultation &amp; website demo request · No obligation
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close demo form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Bar */}
        {!isSubmitted && (
          <div className="px-6 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="font-bold text-[#6257FF] dark:text-[#A5B4FC]">
              Step {currentStep} of {totalSteps}: {stepLabels[currentStep - 1]}
            </span>
            <span className="text-slate-600 dark:text-slate-400 font-semibold tabular-nums">
              {Math.round((currentStep / totalSteps) * 100)}% Complete
            </span>
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {isSubmitted ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
              </div>

              <h3 className="font-display text-2xl font-black text-slate-900 dark:text-white mb-2">
                Enquiry Summary Ready
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-5 leading-relaxed">
                Thank you, <span className="font-semibold text-slate-900 dark:text-white">{formData.fullName}</span>. Your project summary is prepared below. Click <strong>Send via Email App</strong> below to send your enquiry directly to{' '}
                <span className="font-semibold">{BUSINESS_CONTACT.supportEmail}</span> (automated server submission is pending external setup).
              </p>

              <div className="p-4 rounded-2xl bg-[#F8FAFF] dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 max-w-md mx-auto mb-6 text-left text-xs space-y-2">
                {formData.projectType.length > 0 && (
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-600 dark:text-slate-400">Selected Services:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-100 text-right">
                      {formData.projectType.join(', ')}
                    </span>
                  </div>
                )}
                {formData.targetTimeline && (
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-600 dark:text-slate-400">Target Timeline:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      {formData.targetTimeline}
                    </span>
                  </div>
                )}
                {formData.preferredContact && (
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-600 dark:text-slate-400">Contact Method:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-100 text-right">
                      {formData.preferredContact} (
                      {formData.preferredContact === 'Email'
                        ? formData.email
                        : formData.whatsappNumber || formData.email}
                      )
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <span className="text-slate-600 dark:text-slate-400">Marketing Updates:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-100">
                    {marketingOptIn ? 'Opted in (Optional)' : 'Not subscribed'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full text-sm font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] shadow-md shadow-[#6257FF]/20"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send via Email App</span>
                </a>
                <a
                  href={buildGmailHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full text-sm font-bold text-slate-700 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  <span>Open in Gmail</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyDetails}
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-5 rounded-full text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Details</span>
                    </>
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 underline cursor-pointer"
              >
                Back to Homepage
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleNext();
              }}
              noValidate
            >
              {/* Step 1: Contact Information */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Fields marked with <span className="font-bold text-slate-900 dark:text-white">*</span> are required so we can respond to your enquiry. All other fields are optional.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-full-name"
                        className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        Full Name * (Required)
                      </label>
                      <input
                        id="demo-full-name"
                        type="text"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'demo-full-name-err' : undefined}
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#6257FF] dark:focus:border-[#818CF8] focus:ring-1 focus:ring-[#6257FF] dark:focus:ring-[#818CF8]"
                      />
                      {errors.fullName && (
                        <p
                          id="demo-full-name-err"
                          role="alert"
                          className="text-xs text-rose-600 dark:text-rose-400 mt-1"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        Email Address * (Required)
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'demo-email-err' : undefined}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#6257FF] dark:focus:border-[#818CF8] focus:ring-1 focus:ring-[#6257FF] dark:focus:ring-[#818CF8]"
                      />
                      {errors.email && (
                        <p
                          id="demo-email-err"
                          role="alert"
                          className="text-xs text-rose-600 dark:text-rose-400 mt-1"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-business-name"
                        className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        Business or Brand Name (Optional)
                      </label>
                      <input
                        id="demo-business-name"
                        type="text"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder="e.g. Atelier Studio"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#6257FF] dark:focus:border-[#818CF8] focus:ring-1 focus:ring-[#6257FF] dark:focus:ring-[#818CF8]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-country"
                        className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        Country * (Required)
                      </label>
                      <select
                        id="demo-country"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.country)}
                        aria-describedby={errors.country ? 'demo-country-err' : undefined}
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#6257FF] dark:focus:border-[#818CF8] bg-white dark:bg-slate-800/80"
                      >
                        <option value="">Select your country</option>
                        <option value="United States">United States</option>
                        <option value="India">India</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="Australia">Australia</option>
                        <option value="Germany">Germany</option>
                        <option value="Singapore">Singapore</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.country && (
                        <p
                          id="demo-country-err"
                          role="alert"
                          className="text-xs text-rose-600 dark:text-rose-400 mt-1"
                        >
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="demo-whatsapp"
                        className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        WhatsApp Number (Optional unless chosen below)
                      </label>
                      <input
                        id="demo-whatsapp"
                        type="tel"
                        aria-invalid={Boolean(errors.whatsappNumber)}
                        aria-describedby={errors.whatsappNumber ? 'demo-whatsapp-err' : undefined}
                        value={formData.whatsappNumber}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsappNumber: e.target.value })
                        }
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#6257FF] dark:focus:border-[#818CF8]"
                      />
                      {errors.whatsappNumber && (
                        <p
                          id="demo-whatsapp-err"
                          role="alert"
                          className="text-xs text-rose-600 dark:text-rose-400 mt-1"
                        >
                          {errors.whatsappNumber}
                        </p>
                      )}
                    </div>

                    <fieldset>
                      <legend className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                        Preferred Contact Method (Optional)
                      </legend>
                      <div className="flex items-center gap-4 pt-2">
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                          <input
                            type="radio"
                            name="contactPref"
                            checked={formData.preferredContact === 'Email'}
                            onChange={() =>
                              setFormData({ ...formData, preferredContact: 'Email' })
                            }
                            className="accent-[#6257FF] w-4 h-4"
                          />
                          <span>Email</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                          <input
                            type="radio"
                            name="contactPref"
                            checked={formData.preferredContact === 'WhatsApp'}
                            onChange={() =>
                              setFormData({ ...formData, preferredContact: 'WhatsApp' })
                            }
                            className="accent-[#6257FF] w-4 h-4"
                          />
                          <span>WhatsApp</span>
                        </label>
                      </div>
                    </fieldset>
                  </div>
                </div>
              )}

              {/* Step 2: Project Details */}
              {currentStep === 2 && (
                <div className="space-y-5">
                  <fieldset>
                    <legend className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                      What are you looking to build? * (Required)
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        'Website Design & Development',
                        'E-commerce Website Development',
                        'AI Chatbot Development',
                        'AI SEO & Growth Services',
                      ].map((type) => {
                        const isSelected = formData.projectType.includes(type);
                        return (
                          <button
                            key={type}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => toggleProjectType(type)}
                            className={`p-3.5 rounded-2xl border text-xs font-semibold cursor-pointer transition-all flex items-center justify-between text-left ${
                              isSelected
                                ? 'border-[#6257FF] dark:border-[#818CF8] bg-[#F3EEFF]/80 dark:bg-indigo-950/80 text-[#6257FF] dark:text-[#A5B4FC]'
                                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <span>{type}</span>
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-[#6257FF] text-white'
                                  : 'border border-slate-300 dark:border-slate-600'
                              }`}
                            >
                              {isSelected && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.projectType && (
                      <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 mt-1">
                        {errors.projectType}
                      </p>
                    )}
                  </fieldset>

                  <fieldset>
                    <legend className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                      Target Launch Timeline (Optional)
                    </legend>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['Urgent (< 1 Mo)', '1 - 2 Months', '2 - 3 Months', 'Flexible'].map(
                        (time) => (
                          <button
                            key={time}
                            type="button"
                            aria-pressed={formData.targetTimeline === time}
                            onClick={() => setFormData({ ...formData, targetTimeline: time })}
                            className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                              formData.targetTimeline === time
                                ? 'bg-[#6257FF] text-white border-[#6257FF]'
                                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          >
                            {time}
                          </button>
                        )
                      )}
                    </div>
                  </fieldset>
                </div>
              )}

              {/* Step 3: Design Preferences */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <fieldset>
                    <legend className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                      Visual Aesthetic Direction (Optional)
                    </legend>
                    <div className="space-y-2">
                      {[
                        'Modern & Clean Glassmorphism (Like New Web)',
                        'Minimalist Luxury & Editorial Typography',
                        'Bold, High-Energy & Dynamic Tech',
                        'Classic Corporate & Highly Functional',
                      ].map((style) => (
                        <label
                          key={style}
                          className={`p-3 rounded-xl border flex items-center gap-3 text-xs font-semibold cursor-pointer transition-all ${
                            formData.designPreference === style
                              ? 'border-[#6257FF] dark:border-[#818CF8] bg-[#EAF2FF] dark:bg-indigo-950/80 text-[#6257FF] dark:text-[#A5B4FC]'
                              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <input
                            type="radio"
                            name="aesthetic"
                            checked={formData.designPreference === style}
                            onChange={() =>
                              setFormData({ ...formData, designPreference: style })
                            }
                            className="accent-[#6257FF] w-4 h-4"
                          />
                          <span>{style}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="demo-reference-links"
                      className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Reference Sites or Inspiration Links (Optional)
                    </label>
                    <input
                      id="demo-reference-links"
                      type="text"
                      value={formData.referenceLinks}
                      onChange={(e) =>
                        setFormData({ ...formData, referenceLinks: e.target.value })
                      }
                      placeholder="e.g. your current site or sites whose layout you like"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#6257FF] dark:focus:border-[#818CF8]"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Budget */}
              {currentStep === 4 && (
                <div className="space-y-5">
                  <fieldset>
                    <legend className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                      Estimated Project Budget (Optional)
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: '$1,500 - $3,500', desc: 'Landing Page / Business Site' },
                        { label: '$3,500 - $6,000', desc: 'Custom E-commerce / Brand Platform' },
                        { label: '$6,000 - $10,000', desc: 'Full AI Suite & Web Application' },
                        { label: '$10,000+', desc: 'Enterprise Scale / Dedicated Partner' },
                      ].map((budget) => {
                        const isSelected = formData.estimatedBudget === budget.label;
                        return (
                          <button
                            key={budget.label}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() =>
                              setFormData({ ...formData, estimatedBudget: budget.label })
                            }
                            className={`p-3.5 rounded-2xl border cursor-pointer transition-all text-left ${
                              isSelected
                                ? 'border-[#6257FF] dark:border-[#818CF8] bg-[#F3EEFF] dark:bg-indigo-950/80 text-[#6257FF] dark:text-[#A5B4FC]'
                                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <div className="font-bold text-sm">{budget.label}</div>
                            <div className="text-xs text-slate-600 dark:text-slate-400">
                              {budget.desc}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>
              )}

              {/* Step 5: Additional Information */}
              {currentStep === 5 && (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="demo-additional-notes"
                      className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Tell us briefly about your goals or challenges (Optional)
                    </label>
                    <textarea
                      id="demo-additional-notes"
                      rows={4}
                      value={formData.additionalNotes}
                      onChange={(e) =>
                        setFormData({ ...formData, additionalNotes: e.target.value })
                      }
                      placeholder="Share what kind of website or features you have in mind. Please avoid sharing passwords or sensitive personal information here."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#6257FF] dark:focus:border-[#818CF8]"
                    />
                  </div>
                </div>
              )}

              {/* Step 6: Review & Explicit Consent */}
              {currentStep === 6 && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 px-4 py-1.5 border border-slate-200/80 dark:border-slate-700/80 divide-y divide-slate-200 dark:divide-slate-700 text-xs">
                    <div className="flex justify-between gap-4 py-2.5">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">
                        Name &amp; Email:
                      </span>
                      <span className="font-bold text-slate-800 dark:text-slate-100 text-right">
                        {formData.fullName} ({formData.email})
                      </span>
                    </div>
                    {formData.businessName.trim() && (
                      <div className="flex justify-between gap-4 py-2.5">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Business:
                        </span>
                        <span className="font-bold text-slate-800 dark:text-slate-100 text-right">
                          {formData.businessName}
                        </span>
                      </div>
                    )}
                    {formData.projectType.length > 0 && (
                      <div className="flex justify-between gap-4 py-2.5">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Scope:
                        </span>
                        <span className="font-bold text-slate-800 dark:text-slate-100 text-right">
                          {formData.projectType.join(', ')}
                        </span>
                      </div>
                    )}
                    {formData.estimatedBudget && (
                      <div className="flex justify-between gap-4 py-2.5">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Estimated Budget:
                        </span>
                        <span className="font-bold text-[#6257FF] dark:text-[#A5B4FC] text-right">
                          {formData.estimatedBudget}
                        </span>
                      </div>
                    )}
                    {formData.preferredContact && (
                      <div className="flex justify-between gap-4 py-2.5">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Preferred Contact:
                        </span>
                        <span className="font-bold text-slate-800 dark:text-slate-100 text-right">
                          {formData.preferredContact}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Required Enquiry Privacy Notice & Acknowledgement */}
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 p-4 space-y-3">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong>How we use this information:</strong> The details above are used strictly to understand your project requirements, prepare your free website demo, and reply via your preferred contact method. See our{' '}
                      <button
                        type="button"
                        onClick={openPrivacyPolicy}
                        className="font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline cursor-pointer"
                      >
                        Privacy Policy
                      </button>{' '}
                      for retention and deletion details.
                    </p>

                    <label className="flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-100 cursor-pointer">
                      <input
                        id="demo-privacy-ack"
                        type="checkbox"
                        checked={privacyAccepted}
                        onChange={(e) => setPrivacyAccepted(e.target.checked)}
                        aria-required="true"
                        aria-invalid={Boolean(errors.privacyAccepted)}
                        className="mt-0.5 w-4 h-4 accent-[#6257FF] rounded shrink-0 cursor-pointer"
                      />
                      <span>
                        I confirm that I have read the Privacy Policy and consent to NewWeb using my submitted details to respond to this free demo enquiry. * (Required)
                      </span>
                    </label>
                    {errors.privacyAccepted && (
                      <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                        {errors.privacyAccepted}
                      </p>
                    )}

                    {/* Separate, UNCHECKED, Optional Marketing Consent */}
                    <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800 cursor-pointer">
                      <input
                        id="demo-marketing-optin"
                        type="checkbox"
                        checked={marketingOptIn}
                        onChange={(e) => setMarketingOptIn(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#6257FF] rounded shrink-0 cursor-pointer"
                      />
                      <span>
                        <strong>(Optional)</strong> Yes, send me occasional updates or news about NewWeb services. This is completely optional and not required to request a demo; you can unsubscribe anytime.
                      </span>
                    </label>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        {!isSubmitted && (
          <div className="px-6 py-4 bg-slate-50/80 dark:bg-slate-900/95 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2 ml-auto">
              {currentStep < totalSteps && (
                <button
                  type="button"
                  onClick={handleSkipToReview}
                  className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Skip to Submit
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] shadow-md shadow-[#6257FF]/25 cursor-pointer"
              >
                <span>{currentStep === totalSteps ? 'Send Request' : 'Next Step'}</span>
                {currentStep === totalSteps ? (
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
