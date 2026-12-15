import { useState, type FormEvent } from "react";
import type { Task } from "../types/task";
import "./taskform.css"
interface TaskFormProps{
    onAdd:(task:Task)=> void;
}
const TaskForm= ({onAdd}:TaskFormProps)=>{
    const [title,setTitle] = useState("");
    const[category,setCategory]= useState("work");
    const [ priority,setPriority] = useState<Task["priority"]>("Medium");
    const [date,setDate] = useState(
        new Date().toISOString().slice(0,10)
    );
      const [schedule, setSchedule] = useState("10:00");

    const handleSubmit = (e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        if(!title.trim()){
            alert("please enter a task title");
            return
        }
        const newTask: Task = {
            id: Date.now(),
            title: title.trim(),
            category,
            priority,
            date,
            schedule,
            status: "Unfinished",
            progress: 0,
        };
onAdd(newTask);

setTitle("");
setSchedule("10:00");
setCategory("work");
setPriority("Medium");
};
return (
    <section className="task-form-section">

      <h2>Add New Task</h2>

      <form
        className="task-form"
        onSubmit={handleSubmit}
      >

        <div className="form-group">
          <label>Task Title</label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            required
          />
        </div>

        <div className="form-group">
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
        </div>

        <div className="form-group">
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
        </div>

        <div className="form-group">
          <label>Due Date</label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Schedule</label>

          <input
            type="time"
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
          />
        </div>

        <button type="submit" className="add-task-btn">
          Add Task
        </button>

      </form>

    </section>
  );
};

export default TaskForm;