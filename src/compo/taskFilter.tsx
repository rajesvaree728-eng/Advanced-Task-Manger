import "./taskfilter.css"
import { Search, SlidersHorizontal } from "lucide-react";
export type TaskSort =
  | "Priority"
  | "Date"
  | "Newest"
  | "Oldest";

interface TaskFiltersProps {
  search: string;
  category: string;
  priority: string;
  status: string;
  sortBy: TaskSort;

  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onSortChange: (value: TaskSort) => void;
}

const TaskFilters = ({
  search,
  category,
  priority,
  status,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onPriorityChange,
  onStatusChange,
  onSortChange,
}: TaskFiltersProps) => {

  return (
    <section className="task-filters">

      <div className="filter-search">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">

        <label>Category</label>

        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Personal">Personal</option>
          <option value="Health">Health</option>
          <option value="Finance">Finance</option>
          <option value="Home">Home</option>
          <option value="Projects">Projects</option>
          <option value="Other">Other</option>
        </select>

      </div>

      <div className="filter-group">

        <label>Priority</label>

        <select
          value={priority}
          onChange={(e) => onPriorityChange(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

      </div>

      <div className="filter-group">

        <label>Status</label>

        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Done">Done</option>
          <option value="In Progress">In Progress</option>
          <option value="Unfinished">Unfinished</option>
        </select>

      </div>

      <div className="filter-group">

        <label>
          <SlidersHorizontal size={15} />
          Sort
        </label>

        <select
          value={sortBy}
          onChange={(e) =>
            onSortChange(e.target.value as TaskSort)
          }
        >
          <option value="Priority">Priority</option>
          <option value="Date">Due Date</option>
          <option value="Newest">Newest First</option>
          <option value="Oldest">Oldest First</option>
        </select>

      </div>

    </section>
  );
};

export default TaskFilters;
