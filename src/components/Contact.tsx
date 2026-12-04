import React, { useRef, useState } from 'react';
import {
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Send,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { ENV } from '../utils/env';

export function Contact({ inFlight = false }: { inFlight?: boolean }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [result, setResult] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formStartedRef = useRef(false);

  const trackFormEvent = (eventName: string, params?: Record<string, string>) => {
    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', eventName, { section_id: 'contact', ...params });
  };

  const handleFormStart = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackFormEvent('form_start', { form_id: 'contact_form' });
  };

  const email = ENV.EMAIL_ID || 'your.email@example.com';
  const githubUrl = ENV.GITHUB_PROFILE_URL || 'https://github.com/ShlokRamteke';
  const linkedinUrl = ENV.LINKEDIN_PROFILE_URL || 'https://linkedin.com';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setResult(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult('TRANSMITTING...');

    const payload = new FormData(event.currentTarget);
    const name = payload.get('name');
    const userEmail = payload.get('email');
    const message = payload.get('message');

    const accessKey = ENV.ACCESS_KEY_FORM;
    if (!accessKey) {
      console.error('Access key is not defined');
      setResult('Error: Form configuration is missing');
      trackFormEvent('form_error', { reason: 'missing_access_key' });
      setIsSubmitting(false);
      return;
    }

    payload.append('access_key', accessKey);
    payload.append('from_name', name as string);
    payload.append('reply_to', userEmail as string);
    payload.append('message', message as string);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully! I'll get back to you soon.");
        trackFormEvent('generate_lead', { form_id: 'contact_form' });
        formStartedRef.current = false;
        setFormData({ name: '', email: '', message: '' });
        (event.target as HTMLFormElement).reset();
      } else {
        console.error('Error', data);
        setResult(data.message || 'Something went wrong. Please try again.');
        trackFormEvent('form_error', { reason: 'api_rejected' });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setResult('Failed to send message. Please try again later.');
      trackFormEvent('form_error', { reason: 'network_error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-section="contact"
      tabIndex={-1}
      className={`section-band scroll-mt-20 px-6 focus:outline-none md:px-12 lg:px-16 ${
        inFlight ? 'py-5' : 'py-24'
      }`}
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Brief + Direct Channels */}
          <div className="lg:col-span-5">
            <h2 className="font-display-3d text-3xl font-bold text-[#f2f5fa] md:text-4xl">
              Initiate Contact
            </h2>
            <div className="section-heading-rule mt-3" />

            <p className="mt-4 max-w-md text-base leading-relaxed text-[#b4bfd4]">
              Building an autonomous agent pipeline, RAG engine, or looking for an AI-focused
              engineer? Drop a signal below.
            </p>

            <div className="spatial-plate mt-6 rounded-lg p-4 font-mono-tech text-xs">
              <div className="flex items-center justify-between text-[#9aa4b8]">
                <span className="inline-flex items-center gap-2 text-[#62b6ff]">
                  <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                  <span>Systems green · Open to collaborate</span>
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {ENV.EMAIL_ID && (
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center justify-between rounded-md border px-3 py-2 text-[#f2f5fa] transition-colors hover:border-[#ff7e36]/55 hover:text-[#ff7e36]"
                    style={{
                      borderColor: 'rgba(232, 238, 250, 0.09)',
                      backgroundColor: 'rgba(6, 7, 11, 0.55)',
                    }}
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <Mail className="h-3.5 w-3.5 text-[#ff7e36]" />
                      <span className="truncate">{email}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 flex-shrink-0" />
                  </a>
                )}

                {inFlight && (
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="flex items-center justify-between rounded-md border px-3 py-2 text-[#f2f5fa] transition-colors hover:border-[#62b6ff]/60 hover:text-[#62b6ff]"
                      style={{
                        borderColor: 'rgba(232, 238, 250, 0.09)',
                        backgroundColor: 'rgba(6, 7, 11, 0.55)',
                      }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Github className="h-3.5 w-3.5 text-[#62b6ff]" />
                        <span>GitHub</span>
                      </span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="flex items-center justify-between rounded-md border px-3 py-2 text-[#f2f5fa] transition-colors hover:border-[#62b6ff]/60 hover:text-[#62b6ff]"
                      style={{
                        borderColor: 'rgba(232, 238, 250, 0.09)',
                        backgroundColor: 'rgba(6, 7, 11, 0.55)',
                      }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Linkedin className="h-3.5 w-3.5 text-[#62b6ff]" />
                        <span>LinkedIn</span>
                      </span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Form Console */}
          <div className="scroll-elevation-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className={`spatial-plate rounded-lg ${inFlight ? 'space-y-3.5 p-5 md:p-6' : 'space-y-5 p-6 md:p-8'}`}
            >
              <div className={inFlight ? 'grid gap-3.5 sm:grid-cols-2' : 'space-y-5'}>
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block font-mono-tech text-xs text-[#9aa4b8]"
                  >
                    NAME
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onFocus={handleFormStart}
                    onChange={handleChange}
                    className={`w-full rounded-md border px-3.5 font-mono-tech text-sm text-[#f2f5fa] placeholder:text-[#5d6880] transition-colors focus:border-[#ff7e36] focus:outline-none ${inFlight ? 'py-2.5' : 'py-3'}`}
                    style={{
                      borderColor: 'rgba(232, 238, 250, 0.12)',
                      backgroundColor: 'rgba(6, 7, 11, 0.72)',
                    }}
                    placeholder="Priya Sharma"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono-tech text-xs text-[#9aa4b8]"
                  >
                    EMAIL
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onFocus={handleFormStart}
                    onChange={handleChange}
                    className={`w-full rounded-md border px-3.5 font-mono-tech text-sm text-[#f2f5fa] placeholder:text-[#5d6880] transition-colors focus:border-[#ff7e36] focus:outline-none ${inFlight ? 'py-2.5' : 'py-3'}`}
                    style={{
                      borderColor: 'rgba(232, 238, 250, 0.12)',
                      backgroundColor: 'rgba(6, 7, 11, 0.72)',
                    }}
                    placeholder="priya@company.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-mono-tech text-xs text-[#9aa4b8]"
                >
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={inFlight ? 3 : 5}
                  value={formData.message}
                  onFocus={handleFormStart}
                  onChange={handleChange}
                  className={`w-full resize-none rounded-md border px-3.5 font-mono-tech text-sm text-[#f2f5fa] placeholder:text-[#5d6880] transition-colors focus:border-[#ff7e36] focus:outline-none ${inFlight ? 'py-2.5' : 'py-3'}`}
                  style={{
                    borderColor: 'rgba(232, 238, 250, 0.12)',
                    backgroundColor: 'rgba(6, 7, 11, 0.72)',
                  }}
                  placeholder="e.g., Hiring for an AI Engineer role, or building an internal RAG / agent workflow..."
                />
              </div>

              {result && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-md border p-3 font-mono-tech text-xs"
                  style={{
                    borderColor:
                      result.includes('success') || result.includes('sent successfully')
                        ? 'rgba(52, 211, 153, 0.4)'
                        : result.includes('TRANSMITTING')
                        ? 'rgba(98, 182, 255, 0.4)'
                        : 'rgba(239, 68, 68, 0.45)',
                    backgroundColor:
                      result.includes('success') || result.includes('sent successfully')
                        ? 'rgba(52, 211, 153, 0.1)'
                        : result.includes('TRANSMITTING')
                        ? 'rgba(98, 182, 255, 0.1)'
                        : 'rgba(239, 68, 68, 0.1)',
                    color:
                      result.includes('success') || result.includes('sent successfully')
                        ? '#34d399'
                        : result.includes('TRANSMITTING')
                        ? '#62b6ff'
                        : '#fca5a5',
                  }}
                >
                  {result.includes('success') ? (
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                  ) : result.includes('TRANSMITTING') ? (
                    <Loader2 className="h-4 w-4 animate-spin flex-shrink-0" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                  )}
                  <span>{result}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-spatial-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>TRANSMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </button>

              <p className="text-center font-mono-tech text-xs text-[#7f8ca6]">
                Replies within 24h · Delivered straight to Shlok&apos;s inbox
              </p>
            </form>
          </div>
        </div>

        {inFlight && (
          <div
            className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4 font-mono-tech text-xs text-[#7f8ca6]"
            style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
          >
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              <span>BUILD: 2026.12.02</span>
              <span>RUNTIME: Production</span>
            </div>
            <span>Shlok Ramteke — Bengaluru, India</span>
          </div>
        )}
      </div>
    </section>
  );
}
