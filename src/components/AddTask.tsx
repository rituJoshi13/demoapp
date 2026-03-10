import { useState } from "react";
import { type mytasks } from "../types/TaskInterface";

interface TaskFormProps {
  tasks?: mytasks[];
  onAddTask?: (task: mytasks) => void;
}

export default function AddTask({ onAddTask }: TaskFormProps) {
  const [taskName, setTaskName] = useState<string>("");
  const [taskDate, setTaskDate] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSubmit = () => {
    setError("");

    if (!taskName.trim()) {
      setError("Task name is required");
      return;
    }

    if (taskName.trim().length < 3) {
      setError("Task name must be at least 3 characters");
      return;
    }

    if (onAddTask) {
      const selectedDate = taskDate ? new Date(taskDate) : new Date();
      const newTask: mytasks = {
        id: crypto.randomUUID(),
        name: taskName.trim(),
        date: selectedDate,
        done: false,
      };
      onAddTask(newTask);
      setTaskName("");
      setTaskDate("");
    }
  };

  const isValid = taskName.trim().length >= 3;

  return (
    <div className="flex-col m-1">
      <label
        htmlFor="first_name"
        className="block mb-2.5 text-sm font-medium text-heading"
      >
        Enter your task
      </label>
      <div className="flex w-full justify-between items-center gap-2">
        <div className="flex-col w-full">
          <input
            type="text"
            id="first_name"
            className={`w-full mr-2.5 bg-neutral-secondary-medium border text-heading text-sm rounded-base focus:ring-brand focus:border-brand block px-3 py-2.5 shadow-xs placeholder:text-body ${error ? "border-red-500" : "border-default-medium"}`}
            required
            value={taskName}
            onChange={(e) => {
              setTaskName(e.target.value);
              setError("");
            }}
            placeholder="Enter task name..."
          />
          {error && <span className="text-red-500 text-xs mt-1">{error}</span>}
        </div>
        <input
          type="date"
          id="task_date"
          min={new Date().toISOString().split("T")[0]}
          className="w-auto bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block px-3 py-2.5 shadow-xs"
          value={taskDate}
          onKeyDown={(e) => e.preventDefault()}
          onChange={(e) => setTaskDate(e.target.value)}
        />
        <button
          type="submit"
          className={`block w-auto rounded-md px-3.5 py-2.5 text-center text-sm font-semibold shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 ${isValid ? "bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-600" : "bg-gray-400 text-gray-200 cursor-not-allowed"}`}
          onClick={handleSubmit}
          disabled={!isValid}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
        </button>
      </div>
    </div>
  );
}
