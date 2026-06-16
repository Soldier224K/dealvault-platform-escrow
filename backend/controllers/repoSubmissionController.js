const RepoSubmission = require('../models/RepoSubmission');
const Issue = require('../models/Issue');
const AppError = require('../utils/AppError');
const githubBot = require('../services/githubBot');

// ─── Helpers ────────────────────────────────────────────────────────────────

const normalizeRepo = (input = '') =>
  input
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/^github\.com\//, '')
    .replace(/\.git$/, '')
    .replace(/\/$/, '');

// ─── Maintainer ─────────────────────────────────────────────────────────────

/**
 * POST /api/repo-submissions
 * A maintainer submits a repository for review (auth required).
 */
exports.createSubmission = async (req, res, next) => {
  try {
    const {
      repoFullName,
      projectName,
      description,
      category,
      projectStage,
      techStack,
      fundingType,
      escrowBudget,
      contactEmail,
      websiteUrl,
      notes,
    } = req.body;

    const repo = normalizeRepo(repoFullName);
    if (!repo || repo.split('/').length !== 2) {
      return next(new AppError('A valid "owner/repo" repository is required.', 400));
    }
    if (!projectName || !projectName.trim()) {
      return next(new AppError('Project name is required.', 400));
    }

    // Block duplicate pending submissions for the same repo by the same maintainer.
    const existingPending = await RepoSubmission.findOne({
      maintainer: req.user._id,
      repoFullName: repo,
      status: 'pending',
    });
    if (existingPending) {
      return next(new AppError('You already have a pending submission for this repository.', 409));
    }

    const submission = await RepoSubmission.create({
      maintainer: req.user._id,
      maintainerUsername: req.user.githubUsername || null,
      repoFullName: repo,
      repoUrl: `https://github.com/${repo}`,
      projectName: projectName.trim(),
      description: description || '',
      category: category || '',
      projectStage: projectStage || '',
      techStack: Array.isArray(techStack) ? techStack : [],
      fundingType: fundingType === 'self-funded' ? 'self-funded' : 'free',
      escrowBudget: Number(escrowBudget) || 0,
      contactEmail: contactEmail || req.user.email || '',
      websiteUrl: websiteUrl || '',
      notes: notes || '',
      status: 'pending',
    });

    res.status(201).json({ success: true, data: { submission } });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/repo-submissions/mine
 * The current user's own submissions.
 */
exports.getMySubmissions = async (req, res, next) => {
  try {
    const submissions = await RepoSubmission.find({ maintainer: req.user._id })
      .sort({ createdAt: -1 })
      .lean();
    res.status(200).json({ success: true, data: { submissions } });
  } catch (err) {
    next(err);
  }
};

// ─── Admin ──────────────────────────────────────────────────────────────────

/**
 * GET /api/repo-submissions
 * List submissions for the admin panel (admin only). Optional ?status= filter.
 */
exports.getSubmissions = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;

    const submissions = await RepoSubmission.find(filter)
      .populate('maintainer', 'name email githubUsername')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({ success: true, data: { submissions } });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/repo-submissions/:id/approve
 * Admin approves a submission. Fetches the repo's open GitHub issues and
 * publishes them as platform Issues, then marks the submission approved.
 */
exports.approveSubmission = async (req, res, next) => {
  try {
    const submission = await RepoSubmission.findById(req.params.id);
    if (!submission) return next(new AppError('Submission not found.', 404));
    if (submission.status !== 'pending') {
      return next(new AppError(`Submission is already ${submission.status}.`, 400));
    }

    // Fetch the repository's open issues from GitHub (public API).
    let githubIssues;
    try {
      githubIssues = await githubBot.listRepoIssues(submission.repoFullName);
    } catch (err) {
      const status = err.response?.status;
      const msg =
        status === 404
          ? `Repository "${submission.repoFullName}" was not found or is private.`
          : status === 403
          ? 'GitHub API rate limit reached. Set GITHUB_TOKEN and retry.'
          : `Failed to fetch issues from GitHub: ${err.message}`;
      return next(new AppError(msg, 502));
    }

    // Upsert each issue so re-approval is idempotent (unique on repo+number).
    let imported = 0;
    for (const gh of githubIssues) {
      await Issue.updateOne(
        { githubRepoFullName: submission.repoFullName, githubIssueNumber: gh.number },
        {
          $set: {
            githubIssueUrl: gh.html_url,
            title: gh.title,
            body: gh.body,
            labels: gh.labels,
            addedBy: submission.maintainerUsername,
            fundingType: submission.fundingType,
            repoSubmission: submission._id,
          },
          $setOnInsert: { status: 'open' },
        },
        { upsert: true }
      );
      imported += 1;
    }

    submission.status = 'approved';
    submission.reviewedBy = req.user._id;
    submission.reviewedAt = new Date();
    submission.issuesImported = imported;
    await submission.save();

    res.status(200).json({
      success: true,
      message: `Approved. Imported ${imported} issue(s) from ${submission.repoFullName}.`,
      data: { submission, imported },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/repo-submissions/:id/reject
 * Admin rejects a submission (admin only).
 */
exports.rejectSubmission = async (req, res, next) => {
  try {
    const submission = await RepoSubmission.findById(req.params.id);
    if (!submission) return next(new AppError('Submission not found.', 404));
    if (submission.status !== 'pending') {
      return next(new AppError(`Submission is already ${submission.status}.`, 400));
    }

    submission.status = 'rejected';
    submission.reviewedBy = req.user._id;
    submission.reviewedAt = new Date();
    submission.rejectionReason = req.body.reason || null;
    await submission.save();

    res.status(200).json({ success: true, data: { submission } });
  } catch (err) {
    next(err);
  }
};
