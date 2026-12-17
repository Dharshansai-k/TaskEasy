import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, CircleDashed, ListTodo } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatsCard from '../components/dashboard/StatsCard.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import Loader from '../components/common/Loader.jsx';
import taskService from '../services/taskService.js';
import { getErrorMessage } from '../services/api.js';
import useAuth from '../hooks/useAuth.js';

const TaskChart = lazy(() => import('../components/dashboard/TaskChart.jsx'));
const emptyStats = { total: 0, pending: 0, inProgress: 0, completed: 0 };

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(emptyStats);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const [nextStats, nextTasks] = await Promise.all([taskService.stats(), taskService.list()]);
      setStats(nextStats);
      setTasks(nextTasks.slice(0, 4));
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function changeStatus(task, status) {
    try {
      await taskService.update(task._id, { status });
      await load();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"? This can't be undone.`)) return;
    try {
      await taskService.remove(task._id);
      await load();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  const firstName = user?.name?.trim().split(/\s+/)[0] || 'there';

  return (
    <div className="page-content">
      <div className="welcome-row">
        <div><span className="eyebrow">YOUR WORKSPACE</span><h1>Good to see you, {firstName}<span className="wave"> ✦</span></h1><p>Let's make today count, one task at a time.</p></div>
        <Link to="/tasks/new" className="button button-primary"><span>+</span> Create task</Link>
      </div>
      {error && <div className="form-error page-error" role="alert">{error}</div>}
      {loading ? <Loader label="Gathering your tasks..." /> : (
        <>
          <section className="stats-grid">
            <StatsCard label="Total tasks" value={stats.total} note="Across your workspace" icon={ListTodo} tone="violet" />
            <StatsCard label="To do" value={stats.pending} note="Ready when you are" icon={CircleDashed} tone="amber" />
            <StatsCard label="In progress" value={stats.inProgress} note="You're making moves" icon={ArrowRight} tone="blue" />
            <StatsCard label="Completed" value={stats.completed} note="Look at you go" icon={CheckCircle2} tone="green" />
          </section>
          <section className="dashboard-grid">
            <Suspense fallback={<div className="chart-card chart-loading">Loading chart...</div>}>
              <TaskChart stats={stats} />
            </Suspense>
            <div className="focus-card">
              <div className="focus-spark">✦</div>
              <span className="eyebrow">A GENTLE REMINDER</span>
              <h2>Progress, not perfection.</h2>
              <p>Every task you finish is a little promise kept to yourself. Keep going at your own pace.</p>
              <div className="focus-foot"><span>You've got this</span><span className="focus-dots">● ● ●</span></div>
            </div>
          </section>
          <section className="recent-section">
            <div className="section-heading recent-heading">
              <div><h2>Up next</h2><p>A few things from your task list</p></div>
              <Link to="/tasks" className="text-link">View all tasks <ArrowRight size={15} /></Link>
            </div>
            <TaskList tasks={tasks} onStatusChange={changeStatus} onDelete={deleteTask} emptyTitle="A fresh start" emptyText="Create your first task and make it official." />
          </section>
        </>
      )}
    </div>
  );
}
