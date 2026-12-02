'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Briefcase,
  Edit3,
  ExternalLink,
  Lock,
  LogOut,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { BlogPost, CaseStudy } from '@/types/cms';
import { BlogEditorForm } from './BlogEditorForm';
import { CaseStudyEditorForm } from './CaseStudyEditorForm';

interface AdminPortalProps {
  initialAuthenticated: boolean;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  initialAuthenticated,
}) => {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<'blogs' | 'case-studies'>('blogs');
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [editingBlog, setEditingBlog] = useState<BlogPost | 'new' | null>(null);
  const [editingStudy, setEditingStudy] = useState<CaseStudy | 'new' | null>(
    null
  );

  const fetchAllContent = useCallback(async () => {
    setLoadingData(true);
    try {
      const [bRes, cRes] = await Promise.all([
        fetch('/api/admin/blogs', { cache: 'no-store' }),
        fetch('/api/admin/case-studies', { cache: 'no-store' }),
      ]);

      if (bRes.status === 401 || cRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      const bJson = (await bRes.json()) as { posts?: BlogPost[] };
      const cJson = (await cRes.json()) as { caseStudies?: CaseStudy[] };

      setBlogs(bJson.posts || []);
      setCaseStudies(cJson.caseStudies || []);
    } catch {
      // ignore fetch error
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchAllContent();
    }
  }, [authenticated, fetchAllContent]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        setLoginError(data?.error || 'Invalid credentials');
        return;
      }

      setAuthenticated(true);
      setPassword('');
    } catch {
      setLoginError('Network error while signing in.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setAuthenticated(false);
    setEditingBlog(null);
    setEditingStudy(null);
  };

  const handleDeleteBlog = async (post: BlogPost) => {
    if (!window.confirm(`Delete blog "${post.title}" permanently?`)) return;
    await fetch(`/api/admin/blogs/${post.id}`, { method: 'DELETE' });
    fetchAllContent();
  };

  const handleDeleteCaseStudy = async (cs: CaseStudy) => {
    if (!window.confirm(`Delete case study "${cs.companyName}" permanently?`))
      return;
    await fetch(`/api/admin/case-studies/${cs.id}`, { method: 'DELETE' });
    fetchAllContent();
  };

  /* ─── Login View ─── */
  if (!authenticated) {
    return (
      <div className="adm-login-screen">
        <div className="adm-login-card">
          <img
            src="/logo/logo-white.png"
            alt="GateShield"
            className="adm-login-logo"
          />
          <div className="adm-login-badge">
            <Lock size={13} />
            <span>CMS Admin Console</span>
          </div>
          <h1>Sign in to GateShield Admin</h1>
          <p>Manage website blogs, case studies, and media uploads.</p>

          {loginError && <div className="adm-alert-error">{loginError}</div>}

          <form onSubmit={handleLogin} className="adm-login-form">
            <div className="adm-field">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                autoComplete="username"
                required
              />
            </div>

            <div className="adm-field">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                autoComplete="current-password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="adm-primary-btn full"
            >
              {loggingIn ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <Link href="/" className="adm-back-site-link">
            ← Return to GateShield Website
          </Link>
        </div>
      </div>
    );
  }

  /* ─── Authenticated Dashboard View ─── */
  return (
    <div className="adm-shell">
      {/* Top Header */}
      <header className="adm-header">
        <div className="adm-header-inner">
          <div className="adm-brand-row">
            <Link href="/">
              <img
                src="/logo/logo-white.png"
                alt="GateShield"
                className="adm-header-logo"
              />
            </Link>
            <span className="adm-header-tag">CMS Admin</span>
          </div>

          <nav className="adm-nav-tabs">
            <button
              type="button"
              className={`adm-nav-tab ${activeTab === 'blogs' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('blogs');
                setEditingBlog(null);
                setEditingStudy(null);
              }}
            >
              <BookOpen size={15} />
              <span>Blogs ({blogs.length})</span>
            </button>

            <button
              type="button"
              className={`adm-nav-tab ${
                activeTab === 'case-studies' ? 'active' : ''
              }`}
              onClick={() => {
                setActiveTab('case-studies');
                setEditingBlog(null);
                setEditingStudy(null);
              }}
            >
              <Briefcase size={15} />
              <span>Case Studies ({caseStudies.length})</span>
            </button>
          </nav>

          <div className="adm-header-right">
            <Link href="/blog" target="_blank" className="adm-ext-link">
              <span>View /blog</span>
              <ExternalLink size={13} />
            </Link>
            <Link href="/case-studies" target="_blank" className="adm-ext-link">
              <span>View /case-studies</span>
              <ExternalLink size={13} />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="adm-logout-btn"
            >
              <LogOut size={14} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="adm-main">
        {activeTab === 'blogs' ? (
          editingBlog ? (
            <BlogEditorForm
              initialPost={editingBlog === 'new' ? null : editingBlog}
              onCancel={() => setEditingBlog(null)}
              onSaved={() => {
                setEditingBlog(null);
                fetchAllContent();
              }}
            />
          ) : (
            <div className="adm-list-view">
              <div className="adm-list-header">
                <div>
                  <h2>Blog Articles</h2>
                  <p>
                    Create, edit, or publish articles for{' '}
                    <code>/blog</code> and <code>/blog/[slug]</code>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingBlog('new')}
                  className="adm-primary-btn"
                >
                  <Plus size={16} />
                  <span>New Blog Post</span>
                </button>
              </div>

              {loadingData ? (
                <div className="adm-loading">Loading blogs…</div>
              ) : (
                <div className="adm-table-card">
                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Article</th>
                        <th>Category</th>
                        <th>Published</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {blogs.map((post) => (
                        <tr key={post.id}>
                          <td>
                            <div className="adm-row-title">{post.title}</div>
                            <div className="adm-row-slug">/blog/{post.slug}</div>
                          </td>
                          <td>{post.category}</td>
                          <td>{post.publishedAt}</td>
                          <td>
                            <span
                              className={`adm-status-badge ${post.status}`}
                            >
                              {post.status}
                            </span>
                          </td>
                          <td>
                            <div className="adm-row-actions">
                              {post.status === 'published' && (
                                <Link
                                  href={`/blog/${post.slug}`}
                                  target="_blank"
                                  className="adm-action-icon"
                                  title="Open live page"
                                >
                                  <ExternalLink size={15} />
                                </Link>
                              )}
                              <button
                                type="button"
                                className="adm-action-icon"
                                onClick={() => setEditingBlog(post)}
                                title="Edit blog"
                              >
                                <Edit3 size={15} />
                              </button>
                              <button
                                type="button"
                                className="adm-action-icon danger"
                                onClick={() => handleDeleteBlog(post)}
                                title="Delete blog"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )
        ) : editingStudy ? (
          <CaseStudyEditorForm
            initialStudy={editingStudy === 'new' ? null : editingStudy}
            onCancel={() => setEditingStudy(null)}
            onSaved={() => {
              setEditingStudy(null);
              fetchAllContent();
            }}
          />
        ) : (
          <div className="adm-list-view">
            <div className="adm-list-header">
              <div>
                <h2>Customer Case Studies</h2>
                <p>
                  Manage client success stories for{' '}
                  <code>/case-studies</code> and{' '}
                  <code>/case-studies/[slug]</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingStudy('new')}
                className="adm-primary-btn"
              >
                <Plus size={16} />
                <span>New Case Study</span>
              </button>
            </div>

            {loadingData ? (
              <div className="adm-loading">Loading case studies…</div>
            ) : (
              <div className="adm-table-card">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Company &amp; Headline</th>
                      <th>Industry</th>
                      <th>Published</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {caseStudies.map((cs) => (
                      <tr key={cs.id}>
                        <td>
                          <div className="adm-row-title">
                            {cs.companyName}
                            {cs.isFeatured && (
                              <span className="adm-featured-tag">
                                <Sparkles size={11} /> Featured
                              </span>
                            )}
                          </div>
                          <div className="adm-row-slug">
                            /case-studies/{cs.slug}
                          </div>
                        </td>
                        <td>{cs.industry}</td>
                        <td>{cs.publishedAt}</td>
                        <td>
                          <span className={`adm-status-badge ${cs.status}`}>
                            {cs.status}
                          </span>
                        </td>
                        <td>
                          <div className="adm-row-actions">
                            {cs.status === 'published' && (
                              <Link
                                href={`/case-studies/${cs.slug}`}
                                target="_blank"
                                className="adm-action-icon"
                                title="Open live page"
                              >
                                <ExternalLink size={15} />
                              </Link>
                            )}
                            <button
                              type="button"
                              className="adm-action-icon"
                              onClick={() => setEditingStudy(cs)}
                              title="Edit case study"
                            >
                              <Edit3 size={15} />
                            </button>
                            <button
                              type="button"
                              className="adm-action-icon danger"
                              onClick={() => handleDeleteCaseStudy(cs)}
                              title="Delete case study"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
