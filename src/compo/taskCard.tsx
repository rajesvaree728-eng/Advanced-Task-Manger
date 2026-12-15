import { useState } from "react";
import type { Task } from "../types/task";
import TaskEditForm from "./taskEditForm";
import { CheckCircle, Pencil, Trash2 } from "lucide-react";
import "./taskcard.css"
interface TaskCardProps{
    task:Task;
    onDelete :(id:number)=> void;
    onUpdate:(task:Task) =>void;
}
const TaskCard =({
    task, onDelete, onUpdate,
}:TaskCardProps)=>{
    const [isEditing,setIsEditing]= useState(false);
    const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );
    if (confirmDelete) {
      onDelete(task.id);
    }
  };
  const handleToggleStatus = () => {
    const updatedTask: Task = {
      ...task,

      status:
        task.status === "Done"
          ? "Unfinished"
          : "Done",

      progress:
        task.status === "Done"
          ? 0
          : 100,
    };

    onUpdate(updatedTask);
  };

  const handleEditSave = (updatedTask: Task) => {
    onUpdate(updatedTask);
    setIsEditing(false);
  };

    return ( 
         <div className="task-card">

      {isEditing ? (

        <TaskEditForm
          task={task}
          onSave={handleEditSave}
          onCancel={() => setIsEditing(false)}
        />

      ) : (

        <div className="task-card-content">

          <div className="task-card-top">

            <span>
              {task.date}
            </span>

            <div className="task-actions">

              <button
                type="button"
                onClick={() => setIsEditing(true)}
                aria-label="Edit task"
              >
                <Pencil size={16} />
              </button>

              <button
                type="button"
                onClick={handleDelete}
                aria-label="Delete task"
              >
                <Trash2 size={16} />
              </button>

            </div>
          </div>

          <h3>{task.title}</h3>

          <p>{task.category}</p>

          <div className="task-schedule">
            <span>{task.schedule}</span>
          </div>

          <div className="task-badges">

            <span
              className={`priority-${task.priority.toLowerCase()}`}
            >
              {task.priority}
            </span>

            <span
              className={`status-${task.status
                .toLowerCase()
                .replace(" ", "-")}`}
            >
              {task.status}
            </span>

          </div>

          <div className="task-progress">

            <div className="progress-info">
              <span>Progress</span>
              <span>{task.progress}%</span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${task.progress}%`,
                }}
              />
            </div>

          </div>

          <button
            type="button"
            className="complete-task-btn"
            onClick={handleToggleStatus}
          >
            <CheckCircle size={16} />

            {task.status === "Done"
              ? "Mark as Pending"
              : "Mark as Completed"}
          </button>

        </div>

      )}

    </div>
  );
};
export default TaskCard