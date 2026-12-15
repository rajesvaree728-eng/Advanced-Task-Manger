
import type { TaskSort } from "../compo/taskFilter";
import type { Task } from "../types/task";

// Task statistics
export const getCompletedTasks = (tasks: Task[]) =>
  tasks.filter((task) => task.status === "Done");

export const getPendingTasks = (tasks: Task[]) =>
  tasks.filter((task) => task.status !== "Done");

export const getTaskCount = (tasks: Task[]) =>
  tasks.length;

// Search, filter and sort tasks
interface FilterOptions {
  search: string;
  category: string;
  priority: string;
  status: string;
  sortBy: TaskSort;
}

export const  filterAndSortTasks = (
  tasks: Task[],
  options: FilterOptions
): Task[] => {
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(options.search.toLowerCase());

    const matchesCategory =
      options.category === "All" ||
      task.category === options.category;

    const matchesPriority =
      options.priority === "All" ||
      task.priority === options.priority;

    const matchesStatus =
      options.status === "All" ||
      task.status === options.status;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPriority &&
      matchesStatus
    );
  });

  const priorityRank = {
    High: 3,
    Medium: 2,
    Low: 1,
  };

  return [...filteredTasks].sort((a, b) => {
    switch (options.sortBy) {
      case "Priority":
        return priorityRank[b.priority] - priorityRank[a.priority];

      case "Date":
        return a.date.localeCompare(b.date);

      case "Newest":
        return b.id - a.id;

      case "Oldest":
        return a.id - b.id;

      default:
        return 0;
    }
  });
};
