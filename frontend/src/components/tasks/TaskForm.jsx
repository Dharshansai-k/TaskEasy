import { useState } from 'react';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import taskService from '../../services/taskService.js';
import { getErrorMessage } from '../../services/api.js';
import { toDateInputValue } from '../../utils/dateUtils.js';

export default function TaskForm({ task }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'pending',
    priority: task?.priority || 'medium',
    dueDate: toDateInputValue(task?.dueDate)
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = { ...form, dueDate: form.dueDate || null };
      if (task) await taskService.update(task._id, payload);
      else await taskService.create(payload);
      navigate('/tasks');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="form-page">
      <Link to={task ? `/tasks/${task._id}/edit` : '/tasks'} className="back-link"><ArrowLeft size={16} /> Back to tasks</Link>
      <div className="form-heading">
        <span className="eyebrow">{task ? 'TASK DETAILS' : 'MAKE IT HAPPEN'}</span>
        <h1>{task ? 'Edit task' : 'Create a task'}</h1>
        <p>{task ? 'Make an update and keep things moving.' : 'Give your next great idea a place to start.'}</p>
      </div>
      <form className="task-form" onSubmit={submit}>
        {error && <div className="form-error" role="alert">{error}</div>}
        <label className="form-label">Task name <span>*</span>
          <input name="title" value={form.title} onChange={update} placeholder="e.g. Prepare project proposal" maxLength="160" required autoFocus />
        </label>
        <label className="form-label">Description
          <textarea name="description" value={form.description} onChange={update} placeholder="Add a few details to help you get started..." rows="4" maxLength="2000" />
        </label>
        <div className="form-row">
          <label className="form-label">Priority
            <select name="priority" value={form.priority} onChange={update}>
              <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
            </select>
          </label>
          <label className="form-label">Status
            <select name="status" value={form.status} onChange={update}>
              <option value="pending">To do</option><option value="in-progress">In progress</option><option value="completed">Completed</option>
            </select>
          </label>
        </div>
        <label className="form-label">Due date <span className="optional">(optional)</span>
          <div className="date-input-wrap"><CalendarDays size={17} /><input type="date" name="dueDate" value={form.dueDate} onChange={update} /></div>
        </label>
        <div className="form-actions">
          <Link to="/tasks" className="button button-quiet">Cancel</Link>
          <button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}</button>
        </div>
      </form>
    </div>
  );
}
