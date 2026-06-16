'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { Search, ChevronDown, SlidersHorizontal,
  GitBranch, Clock, Inbox,
  DollarSign, Send
} from 'lucide-react';
import Image from 'next/image';
import { SkeletonIssues } from '../../components/SkeletonLoader';
import AppNavBar from '../../components/AppNavBar';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ExploreIssue {
  id: string;
  number: number;
  title: string;
  repo: string;
  labels: string[];
  reward: number;
  isFree: boolean;
  description: string;
  url: string;
  posted: string;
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

const LABEL_OPTIONS = ['All Labels', 'bug', 'enhancement', 'documentation', 'good first issue', 'help wanted'];
const STACK_OPTIONS = ['All Tech Stack', 'TypeScript', 'Rust', 'Python', 'Solidity', 'Go'];
const SORT_OPTIONS = ['Most Recent', 'Oldest', 'Most Applicants'];

export default function BountiesPage() {
  const { user, isLoading, logout, token } = useAuth();
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [labelFilter, setLabelFilter] = useState('All Labels');
  const [stackFilter, setStackFilter] = useState('All Tech Stack');
  const [sortFilter, setSortFilter] = useState('Most Recent');
  const [profileOpen, setProfileOpen] = useState(false);
  const [issues, setIssues] = useState<ExploreIssue[]>([]);
  const [loadingIssues, setLoadingIssues] = useState(true);
  const [issuesError, setIssuesError] = useState('');

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoadingIssues(true);
      setIssuesError('');
      try {
        const res = await fetch(`${API_BASE}/issues?status=open&limit=100`, {
          credentials: 'include',
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.message || 'Failed to load issues.');
        const mapped: ExploreIssue[] = (data?.data?.issues || []).map((i: Record<string, unknown>) => ({
          id: String(i._id),
          number: Number(i.githubIssueNumber) || 0,
          title: String(i.title || ''),
          repo: String(i.githubRepoFullName || ''),
          labels: Array.isArray(i.labels) ? (i.labels as string[]) : [],
          reward: Number(i.funding) || 0,
          isFree: i.fundingType === 'free' || !i.funding,
          description: String(i.body || ''),
          url: String(i.githubIssueUrl || ''),
          posted: relativeTime(String(i.createdAt || '')),
        }));
        if (active) setIssues(mapped);
      } catch (err) {
        if (active) setIssuesError(err instanceof Error ? err.message : 'Failed to load issues.');
      } finally {
        if (active) setLoadingIssues(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [token]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <AppNavBar />
        <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-10">
          <SkeletonIssues />
        </main>
      </div>
    );
  }

  if (!user) {
    router.replace('/');
    return null;
  }

  const handleLogout = async () => {
    await logout();
    router.replace('/');
  };

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch = issue.title.toLowerCase().includes(search.toLowerCase());
    const matchesLabel = labelFilter === 'All Labels' || issue.labels.includes(labelFilter);
    return matchesSearch && matchesLabel;
  });
  const sortedIssues = sortFilter === 'Oldest' ? [...filteredIssues].reverse() : filteredIssues;

  const avatarSrc = user.githubAvatar || user.avatar;
  const initial = user.name?.[0]?.toUpperCase() || 'U';

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <AppNavBar />

      {/* ─── Page Body ────────────────────────────────────────── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-10 pt-24">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-2">Find projects</h1>
            <p className="text-gray-500 text-sm max-w-md leading-relaxed">
              Find your next contribution. All issues are unassigned and ready for you to tackle.
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-0.5">Open Issues</p>
            <p className="text-5xl font-bold text-gray-900 tracking-tight">{sortedIssues.length}</p>
          </div>
        </div>

        {/* ─── Filter Bar ─────────────────────────────────────── */}
        <div className="flex flex-wrap gap-3 mb-10">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-400 transition-colors"
            />
          </div>

          {/* Dropdowns */}
          {[
            { value: labelFilter, options: LABEL_OPTIONS, setValue: setLabelFilter },
            { value: stackFilter, options: STACK_OPTIONS, setValue: setStackFilter },
            { value: sortFilter,  options: SORT_OPTIONS,  setValue: setSortFilter },
          ].map(({ value, options, setValue }) => (
            <div key={value} className="relative">
              <select
                value={value}
                onChange={e => setValue(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-gray-400 transition-colors cursor-pointer"
              >
                {options.map(opt => <option key={opt}>{opt}</option>)}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          ))}

          {/* Filter Icon Button */}
          <button className="px-3 py-2.5 border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* ─── Issues ──────────────────────────────────────────── */}
        {loadingIssues ? (
          <SkeletonIssues />
        ) : issuesError ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-700">{issuesError}</div>
        ) : sortedIssues.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-20 text-gray-400">
            <Inbox className="h-8 w-8" />
            <p className="text-sm">No issues yet. Approved repositories will appear here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {sortedIssues.map((issue) => (
              <div
                key={issue.id}
                onClick={() => router.push(`/bounties/${issue.id}`)}
                className="cursor-pointer rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-gray-300 hover:shadow-md"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="min-w-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                        <DollarSign className="h-3.5 w-3.5" />
                        {issue.isFree ? 'Free' : `$${issue.reward.toFixed(2)}`}
                      </span>
                      {issue.labels.slice(0, 3).map((label) => (
                        <span key={label} className="rounded-full border border-gray-200 px-3 py-1 text-xs font-semibold text-gray-600">{label}</span>
                      ))}
                    </div>
                    <h2 className="truncate text-lg font-bold text-gray-900">{issue.title}</h2>
                    <p className="mt-1 text-sm text-gray-500">{issue.repo}</p>
                    {issue.description && (
                      <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 line-clamp-3">{issue.description}</p>
                    )}
                    <div className="mt-4 flex items-center gap-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                      <span>{issue.posted}</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); router.push(`/bounties/${issue.id}`); }}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 md:w-32"
                  >
                    <Send className="h-4 w-4" />
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
