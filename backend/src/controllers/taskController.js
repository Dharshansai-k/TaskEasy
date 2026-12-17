import Task from '../models/Task.js';
import { getTaskStats, listTasks } from '../services/taskService.js';

export async function getTasks(req, res, next) {
  try {
    const tasks = await listTasks(req.user._id, req.query);
    return res.json({ tasks });
  } catch (error) {
    return next(error);
  }
}

export async function getStats(req, res, next) {
  try {
    return res.json({ stats: await getTaskStats(req.user._id) });
  } catch (error) {
    return next(error);
  }
}

export async function getTask(req, res, next) {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    return res.json({ task });
  } catch (error) {
    return next(error);
  }
}

export async function createTask(req, res, next) {
  try {
    const task = await Task.create({ ...req.body, user: req.user._id });
    return res.status(201).json({ task });
  } catch (error) {
    return next(error);
  }
}

export async function updateTask(req, res, next) {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    return res.json({ task });
  } catch (error) {
    return next(error);
  }
}

export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
}
