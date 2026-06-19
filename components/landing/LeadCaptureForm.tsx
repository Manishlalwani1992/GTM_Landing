"use client";

import React, { useState } from 'react';
import { Vertical, LeadCapturePayload } from '@/lib/types';
import { Button } from '../ui';

interface LeadCaptureFormProps {
  formWebhookUrl: string;
  campaignId: string;
  vertical: Vertical;
  pageSlug: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  submitLabel?: string;
}

export function LeadCaptureForm({
  formWebhookUrl,
  campaignId,
  vertical,
  pageSlug,
  utmSource,
  utmMedium,
  utmCampaign,
  utmContent,
  submitLabel = "Get My Free Review"
}: LeadCaptureFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    jobTitle: '',
    message: ''
  });

  const inputClass = "w-full px-4 py-3 bg-surface/60 border border-surface-border rounded-lg text-white placeholder:text-surface-muted focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400 transition-all";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    const payload: LeadCapturePayload = {
      ...formData,
      campaignId,
      vertical,
      pageSlug,
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
      utm_content: utmContent,
      submittedAt: new Date().toISOString()
    };

    try {
      if (process.env.NODE_ENV === 'development') {
        console.log('Mock Form Submission Payload:', payload);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSuccess(true);
        // TODO Phase 1 test: replace with real n8n webhook URL when Phase 2 starts
      } else {
        const response = await fetch(formWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }
        setIsSuccess(true);
      }
    } catch (err) {
      setErrorMessage('Something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <section className="py-20 bg-surface relative border-t border-surface-border/50">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-surface-card border border-surface-border rounded-2xl p-8 md:p-12 text-center shadow-xl">
            <div className="w-16 h-16 bg-brand-400/20 text-brand-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl font-display font-bold text-white mb-4">Thanks! We'll be in touch within one business day.</h3>
            <p className="text-surface-muted">We've received your information and our team will review it shortly.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-surface relative border-t border-surface-border/50" id="lead-capture">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-surface-card border border-surface-border rounded-2xl pt-16 pb-20 px-8 md:px-12 shadow-xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Start Your Headless Commerce Journey
            </h2>
            <p className="text-surface-muted font-body">
              Fill out the form below and we'll be in touch to schedule your free architecture review.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="firstName" className="block text-sm font-medium text-surface-muted">First Name <span className="text-brand-400">*</span></label>
                <input required type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} className={inputClass} />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="block text-sm font-medium text-surface-muted">Last Name <span className="text-brand-400">*</span></label>
                <input required type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} className={inputClass} />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-surface-muted">Work Email <span className="text-brand-400">*</span></label>
              <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="company" className="block text-sm font-medium text-surface-muted">Company <span className="text-brand-400">*</span></label>
                <input required type="text" id="company" name="company" value={formData.company} onChange={handleChange} className={inputClass} />
              </div>
              <div className="space-y-2">
                <label htmlFor="jobTitle" className="block text-sm font-medium text-surface-muted">Job Title <span className="text-brand-400">*</span></label>
                <input required type="text" id="jobTitle" name="jobTitle" value={formData.jobTitle} onChange={handleChange} className={inputClass} />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm font-medium text-surface-muted">Tell us about your project</label>
              <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className={inputClass + " resize-y"}></textarea>
            </div>

            {errorMessage && (
              <div className="p-4 bg-red-900/30 border border-red-500/50 rounded-lg">
                <p className="text-red-400 text-sm text-center">{errorMessage}</p>
              </div>
            )}

            <div className="pt-2">
              <Button type="submit" variant="primary" className="w-full py-4 text-lg mb-6" isLoading={isLoading}>
                {submitLabel}
              </Button>
              <p className="text-center text-xs text-surface-muted">
                No spam. No sales calls unless you want them. Response within 1 business day.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
