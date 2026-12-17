import { Search, SlidersHorizontal } from 'lucide-react';

export default function TaskFilters({ filters, onChange }) {
  return (
    <div className="filters">
      <label className="search-field">
        <Search size={17} />
        <input
          aria-label="Search tasks"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />
      </label>
      <label className="select-field">
        <SlidersHorizontal size={16} />
        <select aria-label="Filter by status" value={filters.status} onChange={(event) => onChange({ ...filters, status: event.target.value })}>
          <option value="">All statuses</option>
          <option value="pending">To do</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
      </label>
      <label className="select-field priority-select">
        <select aria-label="Filter by priority" value={filters.priority} onChange={(event) => onChange({ ...filters, priority: event.target.value })}>
          <option value="">All priorities</option>
          <option value="high">High priority</option>
          <option value="medium">Medium priority</option>
          <option value="low">Low priority</option>
        </select>
      </label>
    </div>
  );
}
