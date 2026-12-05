const Task = require('../models/Task');

exports.summary = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.userId });
    const today = new Date().toISOString().slice(0,10);
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status !== 'Completed').length;
    const overdue = tasks.filter(t => t.dueDate < today && t.status !== 'Completed').length;
    const subjects = [...new Set(tasks.map(t => t.subject).filter(Boolean))];
    const subjectProgress = subjects.map(s => {
      const ts = tasks.filter(t => t.subject === s);
      const c = ts.filter(t => t.status === 'Completed').length;
      return { subject: s, total: ts.length, completed: c, percentage: ts.length ? Math.round(c/ts.length*100) : 0 };
    });
    const priorityDistribution = ['Low','Medium','High'].map(p => ({ priority: p, count: tasks.filter(t=>t.priority===p).length }));
    res.json({ total, completed, pending, overdue, completionPercentage: total ? Math.round(completed/total*100):0, subjectProgress, priorityDistribution });
  } catch (e) { next(e); }
};
