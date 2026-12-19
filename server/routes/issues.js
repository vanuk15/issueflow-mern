import { Router } from 'express';
import mongoose from 'mongoose';
import Issue from '../models/Issue.js';

const router = Router();
const allowed = ['title', 'description', 'priority', 'status'];
const valid = (id) => mongoose.isValidObjectId(id);
function payload(body) { return Object.fromEntries(allowed.filter(k => Object.hasOwn(body, k)).map(k => [k, body[k]])); }
function validate(body, requireTitle = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'Invalid request body';
  for (const k of Object.keys(body)) if (!allowed.includes(k)) return `Unknown field: ${k}`;
  for (const k of Object.keys(body)) if (typeof body[k] !== 'string') return `${k} must be a string`;
  if ((requireTitle || Object.hasOwn(body, 'title')) && (!body.title || !body.title.trim())) return 'Title is required';
  if (body.title?.length > 100) return 'Title must be at most 100 characters';
  if (body.description?.length > 1000) return 'Description must be at most 1000 characters';
  if (body.priority && !['Low', 'Medium', 'High'].includes(body.priority)) return 'Invalid priority';
  if (body.status && !['Open', 'In Progress', 'Resolved'].includes(body.status)) return 'Invalid status';
  return null;
}

router.get('/', async (req, res, next) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) { next(err); }
});
router.post('/', async (req, res, next) => {
  try {
    const error = validate(req.body, true);
    if (error) return res.status(400).json({ message: error });
    const issue = await Issue.create(payload(req.body));
    res.status(201).json(issue);
  } catch (err) { next(err); }
});
router.put('/:id', async (req, res, next) => {
  try {
    if (!valid(req.params.id)) return res.status(400).json({ message: 'Invalid issue ID' });
    const error = validate(req.body);
    if (error) return res.status(400).json({ message: error });
    const issue = await Issue.findByIdAndUpdate(req.params.id, payload(req.body), { new: true, runValidators: true });
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json(issue);
  } catch (err) { next(err); }
});
router.delete('/:id', async (req, res, next) => {
  try {
    if (!valid(req.params.id)) return res.status(400).json({ message: 'Invalid issue ID' });
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json({ message: 'Issue deleted' });
  } catch (err) { next(err); }
});
export { validate };
export default router;
