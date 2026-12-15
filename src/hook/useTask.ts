
import { useEffect, useState } from "react";
import type { Task } from "../types/task";
import { intitalTasks } from "../data/intialdata";

const STORAGE_KEY = "task-manager-tasks";

const useTask = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (savedTasks) {
      try {
        return JSON.parse(savedTasks) as Task[];
      } catch {
        return intitalTasks;
      }
    }

    return intitalTasks;
  });

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // CREATE
  const addTask = (newTask: Task) => {
    setTasks((prevTasks) => [
      ...prevTasks,
      newTask,
    ]);
  };

  // DELETE
  const deleteTask = (id: number) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  // UPDATE
  const updateTask = (updatedTask: Task) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    );
  };

  return {
    tasks,
    addTask,
    deleteTask,
    updateTask,
  };
};

export default useTask;
