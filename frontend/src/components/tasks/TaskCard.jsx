import { ArrowUpRight, CalendarDays, Check, Circle, Clock3, MoreHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/dateUtils.js';

const statusNames = { pending: 'To do', 'in-progress': 'In progress', completed: 'Completed' };

export default function TaskCard({ task, onStatusChange, onDelete }) {
  const completed = task.status === 'completed';
  return (
    <article className={`task-card ${completed ? 'task-completed' : ''}`}>
      <button className={`task-check ${completed ? 'checked' : ''}`} onClick={() => onStatusChange(task, completed ? 'pending' : 'completed')} aria-label={completed ? 'Mark task as to do' : 'Mark task as completed'}>
        {completed ? <Check size={15} /> : <Circle size={19} />}
      </button>
      <div className="task-card-content">
        <div className="task-card-heading">
          <Link className="task-title" to={`/tasks/${task._id}/edit`}>{task.title}</Link>
          <button className="icon-button task-menu" aria-label={`Delete ${task.title}`} onClick={() => onDelete(task)}><MoreHorizontal size={19} /></button>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`status-pill status-${task.status}`}><span />{statusNames[task.status]}</span>
          <span className={`priority-label priority-${task.priority}`}><ArrowUpRight size={13} />{task.priority}</span>
          <span className="due-label"><CalendarDays size={14} />{formatDate(task.dueDate)}</span>
        </div>
      </div>
    </article>
  );
}
