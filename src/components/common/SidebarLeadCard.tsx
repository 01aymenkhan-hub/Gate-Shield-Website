'use client';

import React, { useRef, useState } from 'react';
import { CheckCircle2, Send, ShieldCheck } from 'lucide-react';

interface SidebarLeadCardProps {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
}

function makeSubmissionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `lead_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export const SidebarLeadCard: React.FC<SidebarLeadCardProps> = ({
  title = 'Try GateShield for Free!',
  subtitle = 'Book a personalized 15-minute walkthrough for your reception or main gate.',
  buttonLabel = 'Submit Request',
}) => {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const loadedAtRef = useRef<number>(Date.now());
  const submissionIdRef = useRef<string>(makeSubmissionId());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError('');

    if (!fullName.trim() || !company.trim() || !phone.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Please enter a valid work email.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          facilityType: 'Corporate Office',
          message: '',
          website: honeypot,
          submissionId: submissionIdRef.current,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setError(
          data?.error || 'Could not submit right now. Please try again.'
        );
        submissionIdRef.current = makeSubmissionId();
        return;
      }

      setIsSuccess(true);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="gs-sidebar-lead-card">
      <div className="gs-sidebar-lead-badge">
        <ShieldCheck size={14} />
        <span>14-Day Free Trial</span>
      </div>
      <h3 className="gs-sidebar-lead-title">{title}</h3>
      <p className="gs-sidebar-lead-sub">{subtitle}</p>

      {isSuccess ? (
        <div className="gs-sidebar-lead-success">
          <CheckCircle2 size={28} color="#10b981" />
          <strong>Request Received!</strong>
          <p>Our workplace security specialist will contact you shortly.</p>
          <button
            type="button"
            className="gs-sidebar-lead-reset"
            onClick={() => {
              setFullName('');
              setCompany('');
              setPhone('');
              setEmail('');
              setIsSuccess(false);
              loadedAtRef.current = Date.now();
              submissionIdRef.current = makeSubmissionId();
            }}
          >
            Send another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="gs-sidebar-lead-form" noValidate>
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{
              position: 'fixed',
              left: '-9999px',
              width: '1px',
              height: '1px',
              opacity: 0,
              pointerEvents: 'none',
            }}
          />

          {error && <div className="gs-sidebar-lead-error">{error}</div>}

          <input
            type="text"
            placeholder="Full Name *"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="gs-sidebar-lead-input"
            required
          />
          <input
            type="text"
            placeholder="Company / Facility *"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="gs-sidebar-lead-input"
            required
          />
          <input
            type="tel"
            placeholder="Phone / WhatsApp (+92...) *"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="gs-sidebar-lead-input"
            required
          />
          <input
            type="email"
            placeholder="Work Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="gs-sidebar-lead-input"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="gs-sidebar-lead-submit"
          >
            <span>{isSubmitting ? 'Submitting…' : buttonLabel}</span>
            {!isSubmitting && <Send size={14} />}
          </button>
        </form>
      )}
    </div>
  );
};
