import { CheckCheck, ClipboardList } from 'lucide-react';
import TaskCard from './TaskCard.jsx';

export default function TaskList({ tasks, onStatusChange, onDelete, emptyTitle = 'No tasks yet', emptyText = 'Create a task to get your work moving.' }) {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><ClipboardList size={25} /></div>
        <h3>{emptyTitle}</h3>
        <p>{emptyText}</p>
      </div>
    );
  }
  const active = tasks.filter((task) => task.status !== 'completed');
  const completed = tasks.filter((task) => task.status === 'completed');

  return (
    <div className="task-groups">
      {active.length > 0 && (
        <section>
          <div className="task-group-heading"><h3>In motion</h3><span>{active.length}</span></div>
          <div className="task-stack">{active.map((task) => <TaskCard key={task._id} task={task} onStatusChange={onStatusChange} onDelete={onDelete} />)}</div>
        </section>
      )}
      {completed.length > 0 && (
        <section className="completed-group">
          <div className="task-group-heading"><h3><CheckCheck size={16} /> Completed</h3><span>{completed.length}</span></div>
          <div className="task-stack">{completed.map((task) => <TaskCard key={task._id} task={task} onStatusChange={onStatusChange} onDelete={onDelete} />)}</div>
        </section>
      )}
    </div>
  );
}
