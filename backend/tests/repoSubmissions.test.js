/**
 * RepoSubmission + Issue-by-id + Application-withdraw Tests
 *
 * Covers the maintainer repo-onboarding flow (submit → admin approve/reject,
 * GitHub issue import is mocked), the issue detail-by-id endpoint, and the
 * contributor application-withdraw flow.
 */

const request = require('supertest');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const { MongoMemoryServer } = require('mongodb-memory-server');

// Mock the GitHub bot so approval doesn't hit the network.
jest.mock('../services/githubBot', () => ({
  assertWebhookSecretConfigured: jest.fn(),
  listRepoIssues: jest.fn(),
  postIssueComment: jest.fn().mockResolvedValue({}),
  assignIssue: jest.fn().mockResolvedValue({}),
  getIssueDetails: jest.fn(),
  verifyWebhookSignature: jest.fn(),
}));

const githubBot = require('../services/githubBot');
const app = require('../server');
const User = require('../models/User');
const Issue = require('../models/Issue');
const Application = require('../models/Application');
const RepoSubmission = require('../models/RepoSubmission');

let mongoServer;
let maintainer, admin, contributor;
let maintainerToken, adminToken, contributorToken;

const tokenFor = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
  process.env.JWT_SECRET = 'test_jwt_secret_that_is_long_enough';
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Promise.all([
    User.deleteMany({}),
    Issue.deleteMany({}),
    Application.deleteMany({}),
    RepoSubmission.deleteMany({}),
  ]);

  maintainer = await User.create({
    name: 'Maintainer', email: 'maint@test.com', password: 'password123',
    role: 'maintainer', githubUsername: 'maint-gh', accountStatus: 'active',
  });
  admin = await User.create({
    name: 'Admin', email: 'admin@test.com', password: 'password123',
    role: 'admin', githubUsername: 'admin-gh', accountStatus: 'active',
  });
  contributor = await User.create({
    name: 'Contributor', email: 'contrib@test.com', password: 'password123',
    role: 'contributor', githubUsername: 'contrib-gh', accountStatus: 'active',
  });

  maintainerToken = tokenFor(maintainer);
  adminToken = tokenFor(admin);
  contributorToken = tokenFor(contributor);

  githubBot.listRepoIssues.mockReset();
});

const validBody = {
  repoFullName: 'octocat/hello-world',
  projectName: 'Hello World',
  description: 'A great project',
  category: 'developer-tools',
  projectStage: 'beta',
  techStack: ['TypeScript'],
  fundingType: 'free',
  contactEmail: 'maint@test.com',
};

// ── Submit ──────────────────────────────────────────────────────────────────
describe('POST /api/repo-submissions', () => {
  it('rejects unauthenticated requests', async () => {
    const res = await request(app).post('/api/repo-submissions').send(validBody);
    expect(res.status).toBe(401);
  });

  it('rejects an invalid repo name', async () => {
    const res = await request(app)
      .post('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`)
      .send({ ...validBody, repoFullName: 'not-a-valid-repo' });
    expect(res.status).toBe(400);
  });

  it('rejects a missing project name', async () => {
    const res = await request(app)
      .post('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`)
      .send({ ...validBody, projectName: '' });
    expect(res.status).toBe(400);
  });

  it('creates a submission and normalizes a URL repo', async () => {
    const res = await request(app)
      .post('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`)
      .send({ ...validBody, repoFullName: 'https://github.com/octocat/hello-world' });
    expect(res.status).toBe(201);
    expect(res.body.data.submission.repoFullName).toBe('octocat/hello-world');
    expect(res.body.data.submission.status).toBe('pending');
  });

  it('blocks a duplicate pending submission for the same repo', async () => {
    await request(app).post('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`).send(validBody);
    const res = await request(app).post('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`).send(validBody);
    expect(res.status).toBe(409);
  });
});

// ── List ────────────────────────────────────────────────────────────────────
describe('GET /api/repo-submissions', () => {
  it('lets a user list their own submissions via /mine', async () => {
    await request(app).post('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`).send(validBody);
    const res = await request(app).get('/api/repo-submissions/mine')
      .set('Authorization', `Bearer ${maintainerToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.submissions).toHaveLength(1);
  });

  it('forbids non-admins from listing all submissions', async () => {
    const res = await request(app).get('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`);
    expect(res.status).toBe(403);
  });

  it('lets an admin list submissions, filtered by status', async () => {
    await request(app).post('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`).send(validBody);
    const res = await request(app).get('/api/repo-submissions?status=pending')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.submissions).toHaveLength(1);
  });
});

// ── Approve / Reject ──────────────────────────────────────────────────────────
describe('PATCH /api/repo-submissions/:id/approve', () => {
  async function createSubmission() {
    const res = await request(app).post('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`).send(validBody);
    return res.body.data.submission._id;
  }

  it('forbids non-admins', async () => {
    const id = await createSubmission();
    const res = await request(app).patch(`/api/repo-submissions/${id}/approve`)
      .set('Authorization', `Bearer ${maintainerToken}`);
    expect(res.status).toBe(403);
  });

  it('404s for an unknown submission', async () => {
    const res = await request(app)
      .patch(`/api/repo-submissions/${new mongoose.Types.ObjectId()}/approve`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(404);
  });

  it('approves and imports the repo issues', async () => {
    githubBot.listRepoIssues.mockResolvedValueOnce([
      { number: 1, title: 'Fix bug', body: 'b', html_url: 'https://gh/1', labels: ['bug'] },
      { number: 2, title: 'Add docs', body: 'd', html_url: 'https://gh/2', labels: ['documentation'] },
    ]);
    const id = await createSubmission();
    const res = await request(app).patch(`/api/repo-submissions/${id}/approve`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.imported).toBe(2);
    const issues = await Issue.find({ githubRepoFullName: 'octocat/hello-world' });
    expect(issues).toHaveLength(2);
  });

  it('rejects approving an already-settled submission', async () => {
    githubBot.listRepoIssues.mockResolvedValue([]);
    const id = await createSubmission();
    await request(app).patch(`/api/repo-submissions/${id}/approve`)
      .set('Authorization', `Bearer ${adminToken}`);
    const res = await request(app).patch(`/api/repo-submissions/${id}/approve`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(400);
  });

  it('returns 502 when GitHub fetch fails', async () => {
    githubBot.listRepoIssues.mockRejectedValueOnce(
      Object.assign(new Error('not found'), { response: { status: 404 } })
    );
    const id = await createSubmission();
    const res = await request(app).patch(`/api/repo-submissions/${id}/approve`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(502);
  });
});

describe('PATCH /api/repo-submissions/:id/reject', () => {
  it('lets an admin reject a submission', async () => {
    const created = await request(app).post('/api/repo-submissions')
      .set('Authorization', `Bearer ${maintainerToken}`).send(validBody);
    const id = created.body.data.submission._id;
    const res = await request(app).patch(`/api/repo-submissions/${id}/reject`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reason: 'Out of scope' });
    expect(res.status).toBe(200);
    expect(res.body.data.submission.status).toBe('rejected');
  });
});

// ── Issue by id ────────────────────────────────────────────────────────────────
describe('GET /api/issues/by-id/:id', () => {
  it('returns an issue with its applications', async () => {
    const issue = await Issue.create({
      githubIssueNumber: 5,
      githubIssueUrl: 'https://gh/5',
      githubRepoFullName: 'octocat/hello-world',
      title: 'Issue 5', body: 'body', status: 'open',
    });
    await Application.create({
      githubIssueNumber: 5, githubIssueUrl: 'https://gh/5',
      githubRepoFullName: 'octocat/hello-world',
      applicantGithubUsername: 'contrib-gh', applicantUserId: contributor._id,
      applicationLetter: 'I want to work on this', status: 'pending',
    });
    const res = await request(app).get(`/api/issues/by-id/${issue._id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.issue.title).toBe('Issue 5');
    expect(res.body.data.applications).toHaveLength(1);
  });

  it('404s for an unknown id', async () => {
    const res = await request(app).get(`/api/issues/by-id/${new mongoose.Types.ObjectId()}`);
    expect(res.status).toBe(404);
  });
});

// ── Withdraw application ───────────────────────────────────────────────────────
describe('DELETE /api/applications/:id (withdraw)', () => {
  async function createApplication(userId = contributor._id, username = 'contrib-gh') {
    return Application.create({
      githubIssueNumber: 7, githubIssueUrl: 'https://gh/7',
      githubRepoFullName: 'octocat/hello-world',
      applicantGithubUsername: username, applicantUserId: userId,
      applicationLetter: 'Please assign me', status: 'pending',
    });
  }

  it('lets the applicant withdraw their own application', async () => {
    const appn = await createApplication();
    const res = await request(app).delete(`/api/applications/${appn._id}`)
      .set('Authorization', `Bearer ${contributorToken}`);
    expect(res.status).toBe(200);
    expect(await Application.findById(appn._id)).toBeNull();
  });

  it('forbids withdrawing someone else\'s application', async () => {
    const appn = await createApplication(maintainer._id, 'maint-gh');
    const res = await request(app).delete(`/api/applications/${appn._id}`)
      .set('Authorization', `Bearer ${contributorToken}`);
    expect(res.status).toBe(403);
  });

  it('404s for an unknown application', async () => {
    const res = await request(app)
      .delete(`/api/applications/${new mongoose.Types.ObjectId()}`)
      .set('Authorization', `Bearer ${contributorToken}`);
    expect(res.status).toBe(404);
  });

  it('refuses to withdraw a confirmed application', async () => {
    const appn = await Application.create({
      githubIssueNumber: 8, githubIssueUrl: 'https://gh/8',
      githubRepoFullName: 'octocat/hello-world',
      applicantGithubUsername: 'contrib-gh', applicantUserId: contributor._id,
      applicationLetter: 'Already confirmed', status: 'confirmed',
    });
    const res = await request(app).delete(`/api/applications/${appn._id}`)
      .set('Authorization', `Bearer ${contributorToken}`);
    expect(res.status).toBe(400);
  });
});

// ── Issue by repo/owner/number ─────────────────────────────────────────────────
describe('GET /api/issues/:owner/:repo/:number', () => {
  it('returns the issue with its applications', async () => {
    await Issue.create({
      githubIssueNumber: 9, githubIssueUrl: 'https://gh/9',
      githubRepoFullName: 'octocat/hello-world', title: 'Issue 9', status: 'open',
    });
    const res = await request(app).get('/api/issues/octocat/hello-world/9');
    expect(res.status).toBe(200);
    expect(res.body.data.issue.githubIssueNumber).toBe(9);
  });

  it('404s for a missing issue', async () => {
    const res = await request(app).get('/api/issues/octocat/hello-world/999');
    expect(res.status).toBe(404);
  });
});

describe('GET /api/issues/by-id/:id (malformed)', () => {
  it('404s for a malformed id', async () => {
    const res = await request(app).get('/api/issues/by-id/not-a-valid-objectid');
    expect(res.status).toBe(404);
  });
});

describe('GET /api/issues (filters)', () => {
  it('filters by status and repo', async () => {
    await Issue.create({
      githubIssueNumber: 11, githubIssueUrl: 'https://gh/11',
      githubRepoFullName: 'octocat/hello-world', title: 'Open one', status: 'open',
    });
    const res = await request(app).get('/api/issues?status=open&repo=octocat/hello-world');
    expect(res.status).toBe(200);
    expect(res.body.data.issues.length).toBeGreaterThanOrEqual(1);
  });
});

describe('POST /api/applications (apply)', () => {
  it('lets a contributor apply to an open issue', async () => {
    await Issue.create({
      githubIssueNumber: 12, githubIssueUrl: 'https://gh/12',
      githubRepoFullName: 'octocat/hello-world', title: 'Apply me', status: 'open',
    });
    const res = await request(app).post('/api/applications')
      .set('Authorization', `Bearer ${contributorToken}`)
      .send({
        githubIssueNumber: 12,
        githubRepoFullName: 'octocat/hello-world',
        applicationLetter: 'I will fix this issue properly',
      });
    expect(res.status).toBe(201);
  });

  it('404s when applying to an unregistered issue', async () => {
    const res = await request(app).post('/api/applications')
      .set('Authorization', `Bearer ${contributorToken}`)
      .send({
        githubIssueNumber: 999,
        githubRepoFullName: 'octocat/hello-world',
        applicationLetter: 'No such issue exists here',
      });
    expect(res.status).toBe(404);
  });
});

// ── Update funding ─────────────────────────────────────────────────────────────
describe('PATCH /api/issues/:id/funding', () => {
  async function makeIssue(addedBy = 'maint-gh', status = 'open') {
    return Issue.create({
      githubIssueNumber: 20, githubIssueUrl: 'https://gh/20',
      githubRepoFullName: 'octocat/hello-world', title: 'Fund me', status, addedBy,
    });
  }

  it('lets an admin set funding with a currency', async () => {
    const issue = await makeIssue();
    const res = await request(app).patch(`/api/issues/${issue._id}/funding`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ funding: 50, fundingCurrency: 'USDC' });
    expect(res.status).toBe(200);
    expect(res.body.data.issue.funding).toBe(50);
  });

  it('rejects a missing funding amount', async () => {
    const issue = await makeIssue();
    const res = await request(app).patch(`/api/issues/${issue._id}/funding`)
      .set('Authorization', `Bearer ${adminToken}`).send({});
    expect(res.status).toBe(400);
  });

  it('rejects a negative funding amount', async () => {
    const issue = await makeIssue();
    const res = await request(app).patch(`/api/issues/${issue._id}/funding`)
      .set('Authorization', `Bearer ${adminToken}`).send({ funding: -5 });
    expect(res.status).toBe(400);
  });

  it('404s for an unknown issue', async () => {
    const res = await request(app).patch(`/api/issues/${new mongoose.Types.ObjectId()}/funding`)
      .set('Authorization', `Bearer ${adminToken}`).send({ funding: 10 });
    expect(res.status).toBe(404);
  });

  it('forbids a maintainer who does not own the issue', async () => {
    const issue = await makeIssue('someone-else');
    const res = await request(app).patch(`/api/issues/${issue._id}/funding`)
      .set('Authorization', `Bearer ${maintainerToken}`).send({ funding: 10 });
    expect(res.status).toBe(403);
  });

  it('refuses funding changes on a non-open issue', async () => {
    const issue = await makeIssue('maint-gh', 'assigned');
    const res = await request(app).patch(`/api/issues/${issue._id}/funding`)
      .set('Authorization', `Bearer ${adminToken}`).send({ funding: 10 });
    expect(res.status).toBe(400);
  });
});
