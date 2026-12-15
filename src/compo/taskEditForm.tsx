
import { useState } from "react";
import type { Task } from "../types/task";
import "./taskeditform.css"
interface TaskEditFormProps {
  task: Task;
  onSave: (updatedTask: Task) => void;
  onCancel: () => void;
}

const TaskEditForm = ({
  task,
  onSave,
  onCancel,
}: TaskEditFormProps) => {

  const [title, setTitle] = useState(task.title);
  const [category, setCategory] = useState(task.category);
  const [priority, setPriority] =
    useState<Task["priority"]>(task.priority);

  const [date, setDate] = useState(task.date);
  const [schedule, setSchedule] = useState(task.schedule);

  const [status, setStatus] =
    useState<Task["status"]>(task.status);

  const [progress, setProgress] = useState(task.progress);

  const handleSave = () => {
    if (!title.trim()) {
      alert("Task title cannot be empty");
      return;
    }

    const updatedTask: Task = {
      ...task,
      title: title.trim(),
      category,
      priority,
      date,
      schedule,
      status,
      progress,
    };

    onSave(updatedTask);
  };

  return (
    <div className="task-edit-form">

      <h3>Edit Task</h3>

      <label>Task Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title"
      />

      <label>Category</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Work">Work</option>
        <option value="Study">Study</option>
        <option value="Personal">Personal</option>
        <option value="Health">Health</option>
        <option value="Finance">Finance</option>
        <option value="Home">Home</option>
        <option value="Projects">Projects</option>
        <option value="Other">Other</option>
      </select>

      <label>Priority</label>
      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value as Task["priority"])
        }
      >
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <label>Due Date</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <label>Schedule</label>
      <input
        type="time"
        value={schedule}
        onChange={(e) => setSchedule(e.target.value)}
      />

      <label>Status</label>
      <select
        value={status}
        onChange={(e) => {
          const newStatus = e.target.value as Task["status"];

          setStatus(newStatus);

          if (newStatus === "Done") {
            setProgress(100);
          } else if (progress === 100) {
            setProgress(0);
          }
        }}
      >
        <option value="Unfinished">Unfinished</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <label>Progress: {progress}%</label>

      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={(e) => {
          const newProgress = Number(e.target.value);

          setProgress(newProgress);

          if (newProgress === 100) {
            setStatus("Done");
          } else if (status === "Done") {
            setStatus(
              newProgress === 0 ? "Unfinished" : "In Progress"
            );
          } else if (newProgress > 0) {
            setStatus("In Progress");
          } else {
            setStatus("Unfinished");
          }
        }}
      />

      <div className="edit-form-actions">
        <button type="button" onClick={handleSave}>
          Save Changes
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>

    </div>
  );
};

export default TaskEditForm;
