const express = require('express');
const Issue = require('../models/Issue');
const { User } = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

// All issue routes require auth
router.use(auth);

// Helper to include reporter / assignee in responses
const issueInclude = [
  { model: User, as: 'reporterUser', attributes: ['_id', 'name', 'email'] },
  { model: User, as: 'assigneeUser', attributes: ['_id', 'name', 'email'] }
];

// Create issue
router.post('/', async (req, res) => {
  try {
    const { title, description, priority, assignee, estimateHours } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const issue = await Issue.create({
      title,
      description,
      priority,
      reporter: req.user.id,
      assignee,
      estimateHours,
      activity: [
        {
          type: 'created',
          message: 'Issue created',
          authorId: req.user.id,
          createdAt: new Date().toISOString()
        }
      ]
    });

    const populated = await Issue.findByPk(issue._id, { include: issueInclude });
    return res.status(201).json(serializeIssue(populated));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// List issues with filters: status, priority, assignee
router.get('/', async (req, res) => {
  try {
    const { status, priority, assignee, search } = req.query;
    const where = {};
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (assignee) where.assignee = assignee;
    if (search) {
      where.title = { [require('sequelize').Op.like]: `%${search}%` };
    }

    const issues = await Issue.findAll({
      where,
      include: issueInclude,
      order: [['createdAt', 'DESC']]
    });

    return res.json(issues.map(serializeIssue));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Get single issue
router.get('/:id', async (req, res) => {
  try {
    const issue = await Issue.findByPk(req.params.id, { include: issueInclude });
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    return res.json(serializeIssue(issue));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Update issue (title, description, priority, assignee, estimate/spent)
router.put('/:id', async (req, res) => {
  try {
    const { title, description, priority, assignee, estimateHours, spentHours } = req.body;
    const issue = await Issue.findByPk(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });

    if (title !== undefined) issue.title = title;
    if (description !== undefined) issue.description = description;
    if (priority !== undefined) issue.priority = priority;
    if (assignee !== undefined) issue.assignee = assignee || null;
    if (estimateHours !== undefined) issue.estimateHours = estimateHours;
    if (spentHours !== undefined) issue.spentHours = spentHours;

    const activity = issue.activity || [];
    activity.push({
      type: 'updated',
      message: 'Issue details updated',
      authorId: req.user.id,
      createdAt: new Date().toISOString()
    });
    issue.activity = activity;

    await issue.save();

    const populated = await Issue.findByPk(issue._id, { include: issueInclude });
    return res.json(serializeIssue(populated));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Update status with workflow control
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ['Open', 'In Progress', 'Resolved', 'Closed'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const issue = await Issue.findByPk(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });

    const oldStatus = issue.status;
    issue.status = status;
    const activity = issue.activity || [];
    activity.push({
      type: 'status_change',
      message: `Status changed from ${oldStatus} to ${status}`,
      fromStatus: oldStatus,
      toStatus: status,
      authorId: req.user.id,
      createdAt: new Date().toISOString()
    });
    issue.activity = activity;

    await issue.save();

    const populated = await Issue.findByPk(issue._id, { include: issueInclude });
    return res.json(serializeIssue(populated));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Add comment/activity entry
router.post('/:id/comments', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: 'Message is required' });

    const issue = await Issue.findByPk(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });

    const activity = issue.activity || [];
    activity.push({
      type: 'comment',
      message,
      authorId: req.user.id,
      createdAt: new Date().toISOString()
    });
    issue.activity = activity;

    await issue.save();

    const populated = await Issue.findByPk(issue._id, { include: issueInclude });
    return res.status(201).json(serializeIssue(populated));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Delete issue
router.delete('/:id', async (req, res) => {
  try {
    const issue = await Issue.findByPk(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    await issue.destroy();
    return res.json({ message: 'Issue deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Convert Sequelize instance to the shape the frontend expects
function serializeIssue(issue) {
  if (!issue) return null;
  const plain = issue.toJSON();
  return {
    ...plain,
    reporter: plain.reporterUser || null,
    assignee: plain.assigneeUser || null
  };
}

module.exports = router;

