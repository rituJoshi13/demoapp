import { useEffect, useState } from "react";
import AddTask from "./AddTask";
import ShowTasks from "./ShowTasks";
import { type mytasks } from "../types/TaskInterface";

interface TasksProps {
  doAdd: boolean;
  doDelete: boolean;
}
export default function Tasks({ doAdd, doDelete }: TasksProps) {
  const [tasks, setTasks] = useState<mytasks[]>([]);

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      const parsed = JSON.parse(storedTasks);
      const tasksArray = Array.isArray(parsed) ? parsed : [parsed];
      const restoredTasks = tasksArray.map((task: mytasks) => ({
        ...task,
        date: new Date(task.date),
      }));
      setTasks(restoredTasks);
    }
  }, []);

  const handleAddTask = (newTask: mytasks) => {
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const handleDeleteTask = (id: string) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const handleToggleDone = (id: string) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task,
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  return (
    <section className="flex-col w-full">
      {doAdd && <AddTask onAddTask={handleAddTask} />}

      {[...tasks]
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .map((task) => (
          <ShowTasks
            task={task}
            btndelete={doDelete}
            onDelete={handleDeleteTask}
            onToggle={handleToggleDone}
          ></ShowTasks>
        ))}
    </section>
  );
}
