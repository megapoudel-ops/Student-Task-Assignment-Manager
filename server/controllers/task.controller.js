const Task = require('../models/Task');

exports.list = async (req, res, next) => {
  try {
    const { search, subject, status, priority, sortBy='dueDate', sortOrder='asc' } = req.query;
    const filter = { user: req.userId };
    if (subject) filter.subject = subject;
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) filter.title = { $regex: search, $options: 'i' };
    const sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    const tasks = await Task.find(filter).sort(sort);
    res.json({ tasks });
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, user: req.userId });
    res.status(201).json({ task });
  } catch (e) { next(e); }
};

exports.getOne = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ task });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.userId }, req.body, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ task });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};
