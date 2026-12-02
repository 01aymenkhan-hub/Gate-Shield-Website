'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ImagePlus,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import type {
  CaseStudy,
  CaseStudyChallenge,
  CaseStudyInput,
  CaseStudyPersonaItem,
  CaseStudyResultItem,
  CaseStudyStat,
  CaseStudyTransformationRow,
  FaqItem,
} from '@/types/cms';
import { slugifyClient, uploadImageFile } from './uploadHelper';

interface CaseStudyEditorFormProps {
  initialStudy: CaseStudy | null;
  onCancel: () => void;
  onSaved: () => void;
}

export const CaseStudyEditorForm: React.FC<CaseStudyEditorFormProps> = ({
  initialStudy,
  onCancel,
  onSaved,
}) => {
  const [title, setTitle] = useState(initialStudy?.title || '');
  const [companyName, setCompanyName] = useState(
    initialStudy?.companyName || ''
  );
  const [companyMonogram, setCompanyMonogram] = useState(
    initialStudy?.companyMonogram || ''
  );
  const [slug, setSlug] = useState(initialStudy?.slug || '');
  const [slugTouched, setSlugTouched] = useState(Boolean(initialStudy));
  const [status, setStatus] = useState<'published' | 'draft'>(
    initialStudy?.status || 'published'
  );
  const [isFeatured, setIsFeatured] = useState(
    initialStudy?.isFeatured ?? false
  );
  const [industry, setIndustry] = useState(
    initialStudy?.industry || 'Manufacturing'
  );
  const [location, setLocation] = useState(initialStudy?.location || '');
  const [planBadge, setPlanBadge] = useState(
    initialStudy?.planBadge || 'Premium Plan · Multi-Gate Deployment'
  );
  const [publishedAt, setPublishedAt] = useState(
    initialStudy?.publishedAt || new Date().toISOString().slice(0, 10)
  );
  const [summary, setSummary] = useState(initialStudy?.summary || '');
  const [coverImage, setCoverImage] = useState(initialStudy?.coverImage || '');
  const [clientLogo, setClientLogo] = useState(initialStudy?.clientLogo || '');

  // Snapshot
  const [snapLocations, setSnapLocations] = useState(
    initialStudy?.snapshot.locations || ''
  );
  const [snapPlan, setSnapPlan] = useState(initialStudy?.snapshot.plan || '');
  const [snapContact, setSnapContact] = useState(
    initialStudy?.snapshot.keyContact || ''
  );
  const [snapCheckInType, setSnapCheckInType] = useState(
    initialStudy?.snapshot.checkInType || 'CNIC Scan + QR Pass'
  );
  const [snapAutomation, setSnapAutomation] = useState(
    initialStudy?.snapshot.automation || '100% Paperless Logs'
  );

  // Hero & Impact Stats
  const [heroStats, setHeroStats] = useState<CaseStudyStat[]>(
    initialStudy?.heroStats?.length
      ? initialStudy.heroStats
      : [
          { value: '80%', label: 'Faster Check-Ins' },
          { value: '100%', label: 'Digital Audit Trail' },
        ]
  );

  // Narrative
  const [contextText, setContextText] = useState(
    initialStudy?.contextText || ''
  );
  const [aboutCompanyText, setAboutCompanyText] = useState(
    initialStudy?.aboutCompanyText || ''
  );
  const [challengesIntro, setChallengesIntro] = useState(
    initialStudy?.challengesIntro || ''
  );
  const [challenges, setChallenges] = useState<CaseStudyChallenge[]>(
    initialStudy?.challenges?.length
      ? initialStudy.challenges
      : [{ title: '', description: '' }]
  );

  // Solution & Checklist
  const [solutionText, setSolutionText] = useState(
    initialStudy?.solutionText || ''
  );
  const [implementationChecklist, setImplementationChecklist] = useState<
    string[]
  >(
    initialStudy?.implementationChecklist?.length
      ? initialStudy.implementationChecklist
      : ['']
  );

  // Transformation Table
  const [transformationRows, setTransformationRows] = useState<
    CaseStudyTransformationRow[]
  >(
    initialStudy?.transformationRows?.length
      ? initialStudy.transformationRows
      : [{ before: '', after: '' }]
  );

  // Results
  const [resultsIntro, setResultsIntro] = useState(
    initialStudy?.resultsIntro || ''
  );
  const [results, setResults] = useState<CaseStudyResultItem[]>(
    initialStudy?.results?.length
      ? initialStudy.results
      : [{ title: '', summary: '', bullets: [''] }]
  );

  // Quote
  const [quoteText, setQuoteText] = useState(initialStudy?.quoteText || '');
  const [quoteAuthor, setQuoteAuthor] = useState(
    initialStudy?.quoteAuthor || ''
  );
  const [quoteRole, setQuoteRole] = useState(initialStudy?.quoteRole || '');

  // Ideal For & FAQs
  const [idealFor, setIdealFor] = useState<CaseStudyPersonaItem[]>(
    initialStudy?.idealFor || []
  );
  const [faqs, setFaqs] = useState<FaqItem[]>(initialStudy?.faqs || []);

  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'cover' | 'logo'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (target === 'cover') setUploadingCover(true);
    else setUploadingLogo(true);
    setError('');

    try {
      const url = await uploadImageFile(file);
      if (target === 'cover') setCoverImage(url);
      else setClientLogo(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadingCover(false);
      setUploadingLogo(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !companyName.trim()) {
      setError('Headline Title and Company Name are required.');
      return;
    }

    setSaving(true);
    setError('');

    const payload: CaseStudyInput = {
      title: title.trim(),
      companyName: companyName.trim(),
      companyMonogram: companyMonogram.trim(),
      slug: (slug || slugifyClient(`${companyName}-${title}`)).trim(),
      status,
      isFeatured,
      industry: industry.trim() || 'Enterprise',
      location: location.trim(),
      planBadge: planBadge.trim(),
      publishedAt,
      summary: summary.trim(),
      coverImage: coverImage.trim(),
      clientLogo: clientLogo.trim(),
      snapshot: {
        locations: snapLocations.trim(),
        plan: snapPlan.trim(),
        keyContact: snapContact.trim(),
        checkInType: snapCheckInType.trim(),
        automation: snapAutomation.trim(),
      },
      heroStats: heroStats
        .map((s) => ({ value: s.value.trim(), label: s.label.trim() }))
        .filter((s) => s.value && s.label),
      contextText: contextText.trim(),
      aboutCompanyText: aboutCompanyText.trim(),
      challengesIntro: challengesIntro.trim(),
      challenges: challenges
        .map((c) => ({
          title: c.title.trim(),
          description: c.description.trim(),
        }))
        .filter((c) => c.title),
      solutionText: solutionText.trim(),
      implementationChecklist: implementationChecklist
        .map((s) => s.trim())
        .filter(Boolean),
      transformationRows: transformationRows
        .map((r) => ({ before: r.before.trim(), after: r.after.trim() }))
        .filter((r) => r.before || r.after),
      resultsIntro: resultsIntro.trim(),
      results: results
        .map((r) => ({
          title: r.title.trim(),
          summary: r.summary.trim(),
          bullets: r.bullets.map((b) => b.trim()).filter(Boolean),
        }))
        .filter((r) => r.title),
      quoteText: quoteText.trim(),
      quoteAuthor: quoteAuthor.trim(),
      quoteRole: quoteRole.trim(),
      idealFor: idealFor
        .map((p) => ({
          title: p.title.trim(),
          description: p.description.trim(),
        }))
        .filter((p) => p.title),
      faqs: faqs
        .map((f) => ({
          question: f.question.trim(),
          answer: f.answer.trim(),
        }))
        .filter((f) => f.question && f.answer),
    };

    try {
      const endpoint = initialStudy
        ? `/api/admin/case-studies/${initialStudy.id}`
        : '/api/admin/case-studies';
      const method = initialStudy ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setError(data?.error || 'Could not save case study.');
        return;
      }

      onSaved();
    } catch {
      setError('Network error while saving case study.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="adm-editor-wrap">
      <div className="adm-editor-topbar">
        <button type="button" onClick={onCancel} className="adm-back-btn">
          <ArrowLeft size={15} />
          <span>Back to Case Studies</span>
        </button>

        <div className="adm-editor-actions">
          <label className="adm-checkbox-pill">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            <span>Featured Spotlight</span>
          </label>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value === 'draft' ? 'draft' : 'published')
            }
            className="adm-status-select"
          >
            <option value="published">Status: Published</option>
            <option value="draft">Status: Draft</option>
          </select>

          <button type="submit" disabled={saving} className="adm-primary-btn">
            <Save size={15} />
            <span>
              {saving
                ? 'Saving…'
                : initialStudy
                  ? 'Update Case Study'
                  : 'Publish Case Study'}
            </span>
          </button>
        </div>
      </div>

      {error && <div className="adm-alert-error">{error}</div>}

      {/* 1. Core Info & Hero */}
      <div className="adm-section-card">
        <h3>1. Client Identity &amp; Hero Section</h3>

        <div className="adm-grid-3">
          <div className="adm-field">
            <label>Client / Company Name *</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value);
                if (!slugTouched) {
                  setSlug(slugifyClient(`${e.target.value}-${title}`));
                }
              }}
              placeholder="e.g. Apex Textiles & Apparel"
              required
            />
          </div>

          <div className="adm-field">
            <label>Monogram (2–3 letters)</label>
            <input
              type="text"
              maxLength={3}
              value={companyMonogram}
              onChange={(e) => setCompanyMonogram(e.target.value.toUpperCase())}
              placeholder="AT"
            />
          </div>

          <div className="adm-field">
            <label>Industry *</label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="Manufacturing / Corporate Offices / Healthcare"
            />
          </div>
        </div>

        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Case Study Headline (H1) *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) {
                  setSlug(slugifyClient(`${companyName}-${e.target.value}`));
                }
              }}
              placeholder="How GateShield Digitized Multi-Gate Visitor Access for..."
              required
            />
          </div>

          <div className="adm-field">
            <label>URL Slug (/case-studies/slug)</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(slugifyClient(e.target.value));
              }}
            />
          </div>
        </div>

        <div className="adm-grid-3">
          <div className="adm-field">
            <label>Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Karachi / Lahore, Pakistan"
            />
          </div>

          <div className="adm-field">
            <label>Plan / Deployment Badge</label>
            <input
              type="text"
              value={planBadge}
              onChange={(e) => setPlanBadge(e.target.value)}
              placeholder="Enterprise Plan · Multi-Location"
            />
          </div>

          <div className="adm-field">
            <label>Publish Date</label>
            <input
              type="date"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
            />
          </div>
        </div>

        <div className="adm-field">
          <label>Executive Summary (Shown in Hero &amp; Listing Card)</label>
          <textarea
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="2–3 sentence summary of what changed and the key results..."
          />
        </div>

        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Cover Photo / Dashboard Visual (16:9)</label>
            <div className="adm-upload-row">
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="/api/uploads/... or /images/..."
              />
              <label className="adm-upload-btn">
                <ImagePlus size={15} />
                <span>{uploadingCover ? 'Uploading…' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUpload(e, 'cover')}
                  hidden
                />
              </label>
            </div>
            {coverImage && (
              <img
                src={coverImage}
                alt="Cover preview"
                className="adm-img-preview"
              />
            )}
          </div>

          <div className="adm-field">
            <label>Client Logo (Optional — uses Monogram if blank)</label>
            <div className="adm-upload-row">
              <input
                type="text"
                value={clientLogo}
                onChange={(e) => setClientLogo(e.target.value)}
                placeholder="/api/uploads/..."
              />
              <label className="adm-upload-btn">
                <ImagePlus size={15} />
                <span>{uploadingLogo ? 'Uploading…' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUpload(e, 'logo')}
                  hidden
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Snapshot Sidebar + Hero Metrics */}
      <div className="adm-section-card">
        <h3>2. Sidebar Snapshot Table &amp; Key Metrics (Up to 4)</h3>

        <div className="adm-grid-3">
          <div className="adm-field">
            <label>Locations Covered</label>
            <input
              type="text"
              value={snapLocations}
              onChange={(e) => setSnapLocations(e.target.value)}
              placeholder="3 Facilities (Lahore)"
            />
          </div>
          <div className="adm-field">
            <label>Plan Tier</label>
            <input
              type="text"
              value={snapPlan}
              onChange={(e) => setSnapPlan(e.target.value)}
              placeholder="Premium / Enterprise Plan"
            />
          </div>
          <div className="adm-field">
            <label>Key Contact</label>
            <input
              type="text"
              value={snapContact}
              onChange={(e) => setSnapContact(e.target.value)}
              placeholder="Name, Designation"
            />
          </div>
        </div>

        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Check-In Type</label>
            <input
              type="text"
              value={snapCheckInType}
              onChange={(e) => setSnapCheckInType(e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Automation Summary</label>
            <input
              type="text"
              value={snapAutomation}
              onChange={(e) => setSnapAutomation(e.target.value)}
            />
          </div>
        </div>

        <div className="adm-section-head-row" style={{ marginTop: '14px' }}>
          <strong>Key Outcome Stats (First 2 also show on listing card)</strong>
          {heroStats.length < 4 && (
            <button
              type="button"
              className="adm-small-btn"
              onClick={() =>
                setHeroStats((prev) => [...prev, { value: '', label: '' }])
              }
            >
              <Plus size={14} />
              <span>Add Stat</span>
            </button>
          )}
        </div>

        {heroStats.map((st, idx) => (
          <div key={idx} className="adm-list-row">
            <input
              type="text"
              value={st.value}
              onChange={(e) =>
                setHeroStats((prev) =>
                  prev.map((item, i) =>
                    i === idx ? { ...item, value: e.target.value } : item
                  )
                )
              }
              placeholder="e.g. 82%"
              style={{ maxWidth: '160px' }}
            />
            <input
              type="text"
              value={st.label}
              onChange={(e) =>
                setHeroStats((prev) =>
                  prev.map((item, i) =>
                    i === idx ? { ...item, label: e.target.value } : item
                  )
                )
              }
              placeholder="e.g. Faster Gate Check-Ins"
            />
            <button
              type="button"
              className="adm-icon-del"
              onClick={() =>
                setHeroStats((prev) => prev.filter((_, i) => i !== idx))
              }
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* 3. Context & About Company */}
      <div className="adm-section-card">
        <h3>3. Context &amp; About the Company</h3>
        <div className="adm-field">
          <label>Context (Separate paragraphs with a blank line)</label>
          <textarea
            rows={4}
            value={contextText}
            onChange={(e) => setContextText(e.target.value)}
          />
        </div>
        <div className="adm-field">
          <label>About the Company</label>
          <textarea
            rows={3}
            value={aboutCompanyText}
            onChange={(e) => setAboutCompanyText(e.target.value)}
          />
        </div>
      </div>

      {/* 4. Challenges */}
      <div className="adm-section-card">
        <div className="adm-section-head-row">
          <h3>4. The Challenge Cards</h3>
          <button
            type="button"
            className="adm-small-btn"
            onClick={() =>
              setChallenges((prev) => [
                ...prev,
                { title: '', description: '' },
              ])
            }
          >
            <Plus size={14} />
            <span>Add Challenge</span>
          </button>
        </div>

        <div className="adm-field">
          <label>Challenges Intro Line (Optional)</label>
          <input
            type="text"
            value={challengesIntro}
            onChange={(e) => setChallengesIntro(e.target.value)}
          />
        </div>

        {challenges.map((ch, idx) => (
          <div key={idx} className="adm-nested-box">
            <div className="adm-nested-head">
              <strong>Challenge #{idx + 1}</strong>
              <button
                type="button"
                className="adm-icon-del"
                onClick={() =>
                  setChallenges((prev) => prev.filter((_, i) => i !== idx))
                }
              >
                <Trash2 size={15} />
              </button>
            </div>
            <div className="adm-grid-2">
              <input
                type="text"
                value={ch.title}
                onChange={(e) =>
                  setChallenges((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, title: e.target.value } : item
                    )
                  )
                }
                placeholder="Challenge title"
              />
              <input
                type="text"
                value={ch.description}
                onChange={(e) =>
                  setChallenges((prev) =>
                    prev.map((item, i) =>
                      i === idx
                        ? { ...item, description: e.target.value }
                        : item
                    )
                  )
                }
                placeholder="Short explanation"
              />
            </div>
          </div>
        ))}
      </div>

      {/* 5. Solution & Checklist */}
      <div className="adm-section-card">
        <div className="adm-section-head-row">
          <h3>5. The Solution &amp; Implementation Checklist</h3>
          <button
            type="button"
            className="adm-small-btn"
            onClick={() =>
              setImplementationChecklist((prev) => [...prev, ''])
            }
          >
            <Plus size={14} />
            <span>Add Checklist Row</span>
          </button>
        </div>

        <div className="adm-field">
          <label>Solution Narrative</label>
          <textarea
            rows={4}
            value={solutionText}
            onChange={(e) => setSolutionText(e.target.value)}
          />
        </div>

        {implementationChecklist.map((row, idx) => (
          <div key={idx} className="adm-list-row">
            <input
              type="text"
              value={row}
              onChange={(e) =>
                setImplementationChecklist((prev) =>
                  prev.map((item, i) => (i === idx ? e.target.value : item))
                )
              }
              placeholder={`Implementation step #${idx + 1}...`}
            />
            <button
              type="button"
              className="adm-icon-del"
              onClick={() =>
                setImplementationChecklist((prev) =>
                  prev.filter((_, i) => i !== idx)
                )
              }
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* 6. Before vs After Table */}
      <div className="adm-section-card">
        <div className="adm-section-head-row">
          <h3>6. Before vs. After GateShield Table</h3>
          <button
            type="button"
            className="adm-small-btn"
            onClick={() =>
              setTransformationRows((prev) => [
                ...prev,
                { before: '', after: '' },
              ])
            }
          >
            <Plus size={14} />
            <span>Add Comparison Row</span>
          </button>
        </div>

        {transformationRows.map((row, idx) => (
          <div key={idx} className="adm-list-row">
            <input
              type="text"
              value={row.before}
              onChange={(e) =>
                setTransformationRows((prev) =>
                  prev.map((item, i) =>
                    i === idx ? { ...item, before: e.target.value } : item
                  )
                )
              }
              placeholder="Before GateShield (✗)"
            />
            <input
              type="text"
              value={row.after}
              onChange={(e) =>
                setTransformationRows((prev) =>
                  prev.map((item, i) =>
                    i === idx ? { ...item, after: e.target.value } : item
                  )
                )
              }
              placeholder="After GateShield (✓)"
            />
            <button
              type="button"
              className="adm-icon-del"
              onClick={() =>
                setTransformationRows((prev) =>
                  prev.filter((_, i) => i !== idx)
                )
              }
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* 7. Results Cards */}
      <div className="adm-section-card">
        <div className="adm-section-head-row">
          <h3>7. Numbered Results Cards</h3>
          <button
            type="button"
            className="adm-small-btn"
            onClick={() =>
              setResults((prev) => [
                ...prev,
                { title: '', summary: '', bullets: [''] },
              ])
            }
          >
            <Plus size={14} />
            <span>Add Result Card</span>
          </button>
        </div>

        <div className="adm-field">
          <label>Results Intro (Optional)</label>
          <input
            type="text"
            value={resultsIntro}
            onChange={(e) => setResultsIntro(e.target.value)}
          />
        </div>

        {results.map((res, idx) => (
          <div key={idx} className="adm-nested-box">
            <div className="adm-nested-head">
              <strong>Result #0{idx + 1}</strong>
              <button
                type="button"
                className="adm-icon-del"
                onClick={() =>
                  setResults((prev) => prev.filter((_, i) => i !== idx))
                }
              >
                <Trash2 size={15} />
              </button>
            </div>
            <div className="adm-grid-2">
              <input
                type="text"
                value={res.title}
                onChange={(e) =>
                  setResults((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, title: e.target.value } : item
                    )
                  )
                }
                placeholder="Outcome title (e.g. 82% Faster Entry)"
              />
              <input
                type="text"
                value={res.summary}
                onChange={(e) =>
                  setResults((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, summary: e.target.value } : item
                    )
                  )
                }
                placeholder="1-line summary"
              />
            </div>
            <div className="adm-field" style={{ marginTop: '8px' }}>
              <label>Bullet Points (One per line)</label>
              <textarea
                rows={3}
                value={res.bullets.join('\n')}
                onChange={(e) =>
                  setResults((prev) =>
                    prev.map((item, i) =>
                      i === idx
                        ? { ...item, bullets: e.target.value.split('\n') }
                        : item
                    )
                  )
                }
                placeholder="Bullet 1&#10;Bullet 2"
              />
            </div>
          </div>
        ))}
      </div>

      {/* 8. Client Quote, Ideal For, & FAQs */}
      <div className="adm-section-card">
        <h3>8. Client Testimonial Quote</h3>
        <div className="adm-field">
          <label>Client Quote</label>
          <textarea
            rows={2}
            value={quoteText}
            onChange={(e) => setQuoteText(e.target.value)}
            placeholder="What the client said about GateShield..."
          />
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Spokesperson Name</label>
            <input
              type="text"
              value={quoteAuthor}
              onChange={(e) => setQuoteAuthor(e.target.value)}
              placeholder="e.g. Tariq Mahmood"
            />
          </div>
          <div className="adm-field">
            <label>Role &amp; Company</label>
            <input
              type="text"
              value={quoteRole}
              onChange={(e) => setQuoteRole(e.target.value)}
              placeholder="Head of Admin & Security, Apex Textiles"
            />
          </div>
        </div>
      </div>

      {/* 9. Ideal For & FAQs */}
      <div className="adm-section-card">
        <div className="adm-section-head-row">
          <h3>9. “Who This Solution Is Ideal For” Cards (Optional)</h3>
          <button
            type="button"
            className="adm-small-btn"
            onClick={() =>
              setIdealFor((prev) => [...prev, { title: '', description: '' }])
            }
          >
            <Plus size={14} />
            <span>Add Persona Card</span>
          </button>
        </div>

        {idealFor.map((p, idx) => (
          <div key={idx} className="adm-list-row">
            <input
              type="text"
              value={p.title}
              onChange={(e) =>
                setIdealFor((prev) =>
                  prev.map((item, i) =>
                    i === idx ? { ...item, title: e.target.value } : item
                  )
                )
              }
              placeholder="Sector / Role title"
            />
            <input
              type="text"
              value={p.description}
              onChange={(e) =>
                setIdealFor((prev) =>
                  prev.map((item, i) =>
                    i === idx
                      ? { ...item, description: e.target.value }
                      : item
                  )
                )
              }
              placeholder="Why GateShield fits them"
            />
            <button
              type="button"
              className="adm-icon-del"
              onClick={() =>
                setIdealFor((prev) => prev.filter((_, i) => i !== idx))
              }
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}

        <div className="adm-section-head-row" style={{ marginTop: '24px' }}>
          <h3>10. Case Study FAQs (Optional)</h3>
          <button
            type="button"
            className="adm-small-btn"
            onClick={() =>
              setFaqs((prev) => [...prev, { question: '', answer: '' }])
            }
          >
            <Plus size={14} />
            <span>Add FAQ</span>
          </button>
        </div>

        {faqs.map((faq, idx) => (
          <div key={idx} className="adm-nested-box">
            <div className="adm-nested-head">
              <strong>FAQ #{idx + 1}</strong>
              <button
                type="button"
                className="adm-icon-del"
                onClick={() =>
                  setFaqs((prev) => prev.filter((_, i) => i !== idx))
                }
              >
                <Trash2 size={15} />
              </button>
            </div>
            <div className="adm-field">
              <input
                type="text"
                value={faq.question}
                onChange={(e) =>
                  setFaqs((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, question: e.target.value } : item
                    )
                  )
                }
                placeholder="Question"
              />
            </div>
            <div className="adm-field">
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) =>
                  setFaqs((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, answer: e.target.value } : item
                    )
                  )
                }
                placeholder="Answer"
              />
            </div>
          </div>
        ))}
      </div>
    </form>
  );
};
