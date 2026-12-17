import { useCallback, useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import TaskFilters from '../components/tasks/TaskFilters.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import Loader from '../components/common/Loader.jsx';
import taskService from '../services/taskService.js';
import { getErrorMessage } from '../services/api.js';

export default function Tasks() {
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const query = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
      setTasks(await taskService.list(query));
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  async function changeStatus(task, status) {
    try {
      await taskService.update(task._id, { status });
      await loadTasks();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"? This can't be undone.`)) return;
    try {
      await taskService.remove(task._id);
      await loadTasks();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  return (
    <div className="page-content">
      <div className="list-page-heading">
        <div><span className="eyebrow">YOUR WORKSPACE</span><h1>All tasks</h1><p>Everything on your plate, in one place.</p></div>
        <Link to="/tasks/new" className="button button-primary"><Plus size={17} /> New task</Link>
      </div>
      <TaskFilters filters={filters} onChange={setFilters} />
      {error && <div className="form-error page-error" role="alert">{error}</div>}
      {loading ? <Loader label="Loading your tasks..." /> : <TaskList tasks={tasks} onStatusChange={changeStatus} onDelete={deleteTask} emptyTitle="No matching tasks" emptyText={filters.search || filters.status || filters.priority ? 'Try adjusting your filters to find what you need.' : 'Add a task to get your list started.'} />}
    </div>
  );
}
