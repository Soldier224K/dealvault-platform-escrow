const mongoose = require('mongoose');

const SUBMISSION_STATUS = ['pending', 'approved', 'rejected'];
const FUNDING_TYPES = ['self-funded', 'free'];

/**
 * RepoSubmission — a maintainer's request to onboard a GitHub repository onto
 * DealVault. Distinct from `Application` (which is a CONTRIBUTOR applying to work
 * on a single issue). On admin approval, the repo's open GitHub issues are fetched
 * and published as platform Issues.
 */
const repoSubmissionSchema = new mongoose.Schema(
  {
    // ── Who submitted ─────────────────────────────────────────────────────────
    maintainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Maintainer is required'],
    },

    maintainerUsername: {
      type: String,
      trim: true,
      default: null,
      // GitHub username snapshot at submission time
    },

    // ── Repository ────────────────────────────────────────────────────────────
    repoFullName: {
      type: String,
      required: [true, 'Repository full name is required'],
      trim: true,
      // e.g. "facebook/react"
    },

    repoUrl: {
      type: String,
      trim: true,
      default: '',
    },

    // ── Project context ───────────────────────────────────────────────────────
    projectName: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: '',
    },

    category: { type: String, trim: true, default: '' },
    projectStage: { type: String, trim: true, default: '' },
    techStack: { type: [String], default: [] },

    // ── Funding model ─────────────────────────────────────────────────────────
    fundingType: {
      type: String,
      enum: FUNDING_TYPES,
      default: 'free',
    },

    escrowBudget: {
      type: Number,
      default: 0,
      min: [0, 'Budget must be non-negative'],
    },

    contactEmail: { type: String, trim: true, default: '' },
    websiteUrl: { type: String, trim: true, default: '' },
    notes: { type: String, trim: true, default: '' },

    // ── Review ────────────────────────────────────────────────────────────────
    status: {
      type: String,
      enum: {
        values: SUBMISSION_STATUS,
        message: `Status must be one of: ${SUBMISSION_STATUS.join(', ')}`,
      },
      default: 'pending',
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },

    reviewedAt: { type: Date, default: null },
    rejectionReason: { type: String, trim: true, default: null },

    // Number of issues imported from GitHub on approval
    issuesImported: { type: Number, default: 0 },
  },
  { timestamps: true }
);

repoSubmissionSchema.index({ status: 1, createdAt: -1 });
repoSubmissionSchema.index({ maintainer: 1 });
repoSubmissionSchema.index({ repoFullName: 1 });

module.exports = mongoose.model('RepoSubmission', repoSubmissionSchema);
