
import type { Task } from "../types/task";
import TaskCard from "./taskCard";
import "./tasklist.css"
interface TaskListProps {
  tasks: Task[];
  onDelete: (id: number) => void;
  onUpdate: (task: Task) => void;
}

const TaskList = ({
  tasks,
  onDelete,
  onUpdate,
}: TaskListProps) => {

  return (
    <section className="task-list-section">

      <div className="task-list-header">
        <h2>My Tasks</h2>

        <span>{tasks.length}</span>
      </div>

      {tasks.length === 0 ? (

        <div className="empty-tasks">
          <h3>No tasks found</h3>
          <p>
            Try changing your filters or add a new task.
          </p>
        </div>

      ) : (

        <div className="task-list-grid">

          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}

        </div>

      )}

    </section>
  );
};

export default TaskList;
