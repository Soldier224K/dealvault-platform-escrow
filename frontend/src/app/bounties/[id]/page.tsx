'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  DollarSign,
  Send,
  Clock,
  User,
  Inbox,
  Loader2,
  ExternalLink,
  Trash2,
} from 'lucide-react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface IssueDetail {
  _id: string;
  githubIssueNumber: number;
  githubIssueUrl: string;
  githubRepoFullName: string;
  title: string;
  body: string;
  labels: string[];
  status: string;
  funding: number;
  fundingType: string;
  createdAt: string;
}

interface ApplicationItem {
  _id: string;
  applicantGithubUsername: string;
  applicationLetter: string;
  status: string;
  createdAt: string;
  applicantUserId?: string | null;
}

function relativeTime(iso: string): string {
  if (!iso) return '';
  const diff = Date.now() - new Date(iso).getTime();
  const day = 86400000;
  if (diff < day) return 'Today';
  const days = Math.floor(diff / day);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

export default function BountyDetailPage() {
  const { user, isLoading, token } = useAuth();
  const router = useRouter();
  const params = useParams();
  const id = String(params?.id || '');

  const [issue, setIssue] = useState<IssueDetail | null>(null);
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState('');
  const [withdrawing, setWithdrawing] = useState(false);

  const authHeaders = useCallback(
    (): Record<string, string> => (token ? { Authorization: `Bearer ${token}` } : {}),
    [token]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/issues/by-id/${id}`, {
        credentials: 'include',
        headers: authHeaders(),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || 'Failed to load issue.');
      setIssue(data?.data?.issue || null);
      setApplications(data?.data?.applications || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load issue.');
    } finally {
      setLoading(false);
    }
  }, [id, authHeaders]);

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace('/');
      return;
    }
    load();
  }, [isLoading, user, router, load]);

  // The current user's application on this issue, if any.
  const myApplication = applications.find(
    (a) =>
      (a.applicantUserId && String(a.applicantUserId) === String(user?.id)) ||
      (!!user?.githubUsername && a.applicantGithubUsername === user.githubUsername)
  );

  const submitApplication = async () => {
    if (!issue || submitting) return;
    if (comment.trim().length < 10) {
      setActionError('Please write at least 10 characters.');
      return;
    }
    setSubmitting(true);
    setActionError('');
    try {
      const res = await fetch(`${API_BASE}/applications`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({
          githubIssueNumber: issue.githubIssueNumber,
          githubRepoFullName: issue.githubRepoFullName,
          applicationLetter: comment.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || 'Failed to submit application.');
      setComment('');
      await load();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  const withdrawApplication = async () => {
    if (!myApplication || withdrawing) return;
    setWithdrawing(true);
    setActionError('');
    try {
      const res = await fetch(`${API_BASE}/applications/${myApplication._id}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: authHeaders(),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || 'Failed to withdraw.');
      await load();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to withdraw.');
    } finally {
      setWithdrawing(false);
    }
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (error || !issue) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-sm text-gray-600">{error || 'Issue not found.'}</p>
        <button
          onClick={() => router.push('/bounties')}
          className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Back to Issues
        </button>
      </div>
    );
  }

  const isFree = issue.fundingType === 'free' || !issue.funding;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center border-b border-gray-100 bg-white/90 px-8 backdrop-blur-sm">
        <button
          onClick={() => router.push('/bounties')}
          className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Issues
        </button>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
        {/* Issue header */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
            <DollarSign className="h-3.5 w-3.5" />
            {isFree ? 'Free' : `$${issue.funding.toFixed(2)}`}
          </span>
          {issue.labels.map((label) => (
            <span key={label} className="rounded-full border border-gray-200 px-3 py-1 text-xs font-semibold text-gray-600">
              {label}
            </span>
          ))}
          {issue.status !== 'open' && (
            <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white capitalize">{issue.status}</span>
          )}
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-gray-900">{issue.title}</h1>
        <p className="mt-1 text-sm text-gray-500">{issue.githubRepoFullName} · #{issue.githubIssueNumber}</p>

        <div className="mt-4 flex items-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <User className="h-4 w-4" />
            {applications.length} applicant{applications.length === 1 ? '' : 's'}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {relativeTime(issue.createdAt)}
          </span>
          <a
            href={issue.githubIssueUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-semibold text-gray-600 hover:text-gray-900"
          >
            View on GitHub <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Description */}
        {issue.body && (
          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold text-gray-900">Description</h2>
            <p className="whitespace-pre-wrap text-base leading-relaxed text-gray-600">{issue.body}</p>
          </div>
        )}

        {/* Apply form — only shown when you haven't applied yet */}
        {!myApplication && (
          <div className="mt-10 border-t border-gray-100 pt-8">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900">Apply to work on this issue</h2>
              <p className="mt-1 text-sm text-gray-500">
                Add a comment explaining why you want to work on this and how you&apos;ll approach it.
                It&apos;s shared with the maintainer and other applicants.
              </p>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={5}
                placeholder="Share your relevant experience and your plan for this issue..."
                className="mt-4 w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-gray-400 focus:ring-2 focus:ring-black/10"
              />
              <p className="mt-1.5 text-xs text-gray-400">Minimum 10 characters. {comment.trim().length} written.</p>
              <button
                onClick={submitApplication}
                disabled={submitting || comment.trim().length < 10}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {submitting ? 'Submitting...' : 'Apply'}
              </button>
            </div>
          </div>
        )}

        {actionError && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{actionError}</div>
        )}

        {/* Applicants */}
        <div className="mt-10">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
            <Inbox className="h-5 w-5 text-gray-500" />
            Applicants
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600">
              {applications.length}
            </span>
          </h2>

          {applications.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 py-14 px-4 text-center">
              <Inbox className="mb-3 h-8 w-8 text-gray-300" />
              <p className="text-sm font-semibold text-gray-700">No applications yet</p>
              <p className="mt-1 text-sm text-gray-500">Be the first to apply.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => {
                const isMine = app._id === myApplication?._id;
                return (
                  <div
                    key={app._id}
                    className={`rounded-xl border bg-white p-5 shadow-sm ${isMine ? 'border-gray-900' : 'border-gray-200'}`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
                          {app.applicantGithubUsername?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            @{app.applicantGithubUsername}
                            {isMine && <span className="ml-1 text-xs font-normal text-gray-500">(You)</span>}
                          </p>
                          <p className="text-xs text-gray-500">{relativeTime(app.createdAt)}</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold capitalize text-gray-800">
                        {app.status}
                      </span>
                    </div>
                    <p className="rounded-lg border border-gray-100 bg-gray-50 p-4 text-sm leading-relaxed text-gray-700">
                      {app.applicationLetter}
                    </p>
                    {isMine && app.status === 'pending' && (
                      <button
                        onClick={withdrawApplication}
                        disabled={withdrawing}
                        className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                      >
                        {withdrawing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                        Withdraw application
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
