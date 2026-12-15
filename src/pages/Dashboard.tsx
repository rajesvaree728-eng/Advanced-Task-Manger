import { useState } from "react";
import Header from "../compo/header";
import Sidebar from "../compo/sidebar";
import SummaryTask from "../compo/summarytask";
import TaskForm from "../compo/taskForm";
import TaskList from "../compo/taskList";
import useTask from "../hook/useTask";
import { filterAndSortTasks, getCompletedTasks, getPendingTasks, getTaskCount } from "../utils/taskHelper";
import type { TaskSort } from "../compo/taskFilter";
import TaskFilters from "../compo/taskFilter";
import "./dashboard.css"
import TasksProgress from "../compo/taskChart";
const Dashboard =()=>{
    const {tasks,addTask, deleteTask, updateTask } = useTask();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [priority, setPriority] = useState("All");
    const [status, setStatus] = useState("All");
    const [sortBy, setSortBy] = useState<TaskSort>("Priority");

    const completedtasks=getCompletedTasks(tasks);
    const pendingtasks= getPendingTasks(tasks);
    const totaltasks= getTaskCount(tasks);
    const filteredTasks = filterAndSortTasks(tasks, {
            search,
            category,
            priority,
            status,
            sortBy,
            });

    return (
        <div className="dashboard-layout">
            <Sidebar/>
            <main className="dashboard-main"id="dashboard">
                <Header/>
                <h1>Today's Tasks</h1>
                <div className="summary-grid">
                        <SummaryTask  title="Total Balance"  value={String(totaltasks)}   color="#5145e5" description="All your tasks"  />
                        <SummaryTask  title="Total Balance"  value={String(completedtasks.length)}   color="#e57d45" description="Successfully completed"  />
                        <SummaryTask  title="Total Balance"  value={String(pendingtasks.length)}   color="#45e588" description="Tasks remaining"  />
                </div>
                <TaskForm onAdd={addTask}/>

                <TaskFilters 
                        search={search}
                        category={category}
                        priority={priority}
                        status={status}
                        sortBy={sortBy}
                        onSearchChange={setSearch}
                        onCategoryChange={setCategory}
                        onPriorityChange={setPriority}
                        onStatusChange={setStatus}
                        onSortChange={setSortBy}
                        />
                <TaskList tasks={filteredTasks} onDelete={deleteTask} onUpdate={updateTask}/>
                <div id="reports">
                <TasksProgress/>
                </div>
            </main>
        </div>
    )
}
export default Dashboard;