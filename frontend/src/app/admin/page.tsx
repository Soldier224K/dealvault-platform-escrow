'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import AppNavBar from '../../components/AppNavBar';
import {
  Loader2,
  CheckCircle2,
  XCircle,
  Github,
  ExternalLink,
  ShieldAlert,
  Inbox,
} from 'lucide-react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

type SubmissionStatus = 'pending' | 'approved' | 'rejected';

interface Submission {
  _id: string;
  repoFullName: string;
  repoUrl: string;
  projectName: string;
  description: string;
  category: string;
  projectStage: string;
  techStack: string[];
  fundingType: 'self-funded' | 'free';
  escrowBudget: number;
  contactEmail: string;
  websiteUrl: string;
  notes: string;
  status: SubmissionStatus;
  issuesImported: number;
  createdAt: string;
  maintainer?: { name?: string; email?: string; githubUsername?: string } | null;
}

const STATUS_TABS: SubmissionStatus[] = ['pending', 'approved', 'rejected'];

export default function AdminPage() {
  const { user, isLoading, token } = useAuth();
  const router = useRouter();

  const [tab, setTab] = useState<SubmissionStatus>('pending');
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState<string | null>(null);
  const [flash, setFlash] = useState('');

  const authHeaders = useCallback(
    (): Record<string, string> => (token ? { Authorization: `Bearer ${token}` } : {}),
    [token]
  );

  // Redirect non-admins away.
  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'admin')) {
      router.replace('/');
    }
  }, [user, isLoading, router]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/repo-submissions?status=${tab}`, {
        credentials: 'include',
        headers: authHeaders(),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || 'Failed to load submissions.');
      setSubmissions(data?.data?.submissions || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load submissions.');
    } finally {
      setLoading(false);
    }
  }, [tab, authHeaders]);

  useEffect(() => {
    if (user?.role === 'admin') load();
  }, [user, load]);

  const review = async (id: string, action: 'approve' | 'reject') => {
    setActionId(id);
    setFlash('');
    setError('');
    try {
      const body =
        action === 'reject' ? JSON.stringify({ reason: 'Rejected by admin.' }) : undefined;
      const res = await fetch(`${API_BASE}/repo-submissions/${id}/${action}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || `Failed to ${action}.`);
      setFlash(data?.message || `Submission ${action}d.`);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to ${action}.`);
    } finally {
      setActionId(null);
    }
  };

  if (isLoading || !user || user.role !== 'admin') {
    return (
      <>
        <AppNavBar showNavItems={false} />
        <div className="min-h-screen bg-[#0a0a0c] pt-20 flex items-center justify-center">
          {user && user.role !== 'admin' ? (
            <div className="flex flex-col items-center gap-3 text-gray-400">
              <ShieldAlert className="w-8 h-8" />
              <p className="text-sm">Admins only.</p>
            </div>
          ) : (
            <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <AppNavBar showNavItems={false} />
      <div className="min-h-screen bg-[#0a0a0c] text-white pt-24 pb-24">
        <main className="mx-auto w-full max-w-5xl px-6">
          <h1 className="text-3xl font-bold tracking-tight mb-1">Admin · Repository Submissions</h1>
          <p className="text-gray-400 text-sm mb-8">
            Review maintainer submissions. Approving fetches the repo&apos;s open GitHub issues and
            publishes them to the Explore page.
          </p>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {STATUS_TABS.map((s) => (
              <button
                key={s}
                onClick={() => setTab(s)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-colors border ${
                  tab === s
                    ? 'bg-white text-black border-white'
                    : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/20'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {flash && (
            <div className="flex items-start gap-3 px-5 py-4 rounded-xl border border-green-500/20 bg-green-950/20 mb-6">
              <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-300">{flash}</p>
            </div>
          )}
          {error && (
            <div className="flex items-start gap-3 px-5 py-4 rounded-xl border border-red-500/20 bg-red-950/20 mb-6">
              <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-300">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-7 h-7 animate-spin text-gray-500" />
            </div>
          ) : submissions.length === 0 ? (
            <div className="flex flex-col items-center gap-3 text-gray-500 py-20">
              <Inbox className="w-8 h-8" />
              <p className="text-sm">No {tab} submissions.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {submissions.map((s) => (
                <div
                  key={s._id}
                  className="bg-[#121216]/70 border border-white/10 rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Github className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <a
                          href={s.repoUrl || `https://github.com/${s.repoFullName}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-mono text-white hover:underline truncate"
                        >
                          {s.repoFullName}
                        </a>
                        <ExternalLink className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                      </div>
                      <p className="text-lg font-bold text-white mt-1">{s.projectName}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                        s.fundingType === 'self-funded'
                          ? 'bg-white/10 text-white border border-white/20'
                          : 'bg-white/5 text-gray-300 border border-white/10'
                      }`}
                    >
                      {s.fundingType === 'self-funded' ? 'Self-Funded' : 'Free / Network'}
                    </span>
                  </div>

                  {s.description && (
                    <p className="text-sm text-gray-400 mb-3 line-clamp-3">{s.description}</p>
                  )}

                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-400 mb-4">
                    <span>Maintainer: <span className="text-white">{s.maintainer?.name || '—'}</span></span>
                    {s.maintainer?.githubUsername && (
                      <span>@{s.maintainer.githubUsername}</span>
                    )}
                    {s.category && <span>Category: <span className="text-white">{s.category}</span></span>}
                    {s.techStack?.length > 0 && (
                      <span>Stack: <span className="text-white">{s.techStack.join(', ')}</span></span>
                    )}
                    {s.status === 'approved' && (
                      <span className="text-green-400">{s.issuesImported} issues imported</span>
                    )}
                  </div>

                  {s.status === 'pending' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => review(s._id, 'approve')}
                        disabled={actionId === s._id}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-bold rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                      >
                        {actionId === s._id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4" />
                        )}
                        Approve &amp; Import Issues
                      </button>
                      <button
                        onClick={() => review(s._id, 'reject')}
                        disabled={actionId === s._id}
                        className="flex items-center gap-2 px-5 py-2.5 border border-white/10 text-white text-sm font-semibold rounded-lg hover:bg-white/5 transition-colors disabled:opacity-50"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}
