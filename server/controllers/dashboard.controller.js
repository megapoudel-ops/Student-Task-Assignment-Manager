const Task = require('../models/Task');

exports.stats = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.userId });
    const today = new Date().toISOString().slice(0,10);
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status !== 'Completed').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    const overdue = tasks.filter(t => t.dueDate < today && t.status !== 'Completed').length;
    const dueToday = tasks.filter(t => t.dueDate === today);
    const upcoming = tasks.filter(t => t.status !== 'Completed').sort((a,b)=>a.dueDate.localeCompare(b.dueDate)).slice(0,5);
    const recent = [...tasks].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5);
    res.json({
      total, completed, pending, inProgress, overdue,
      completionPercentage: total ? Math.round(completed/total*100) : 0,
      dueToday, upcoming, recent,
    });
  } catch (e) { next(e); }
};

exports.upcoming = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.userId, status: { $ne: 'Completed' } }).sort({ dueDate: 1 }).limit(10);
    res.json({ tasks });
  } catch (e) { next(e); }
};

exports.recent = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 }).limit(5);
    res.json({ tasks });
  } catch (e) { next(e); }
};
