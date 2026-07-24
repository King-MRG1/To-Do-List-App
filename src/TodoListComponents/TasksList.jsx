import Task from "./Task";
import { useContext } from "react";
import { TaskContext } from "../Context/TaskContext";
export default function TasksList({ state }) {
  let { tasks, setTasks } = useContext(TaskContext);

  function handleToggleTask(taskId) {
    let currentTasks = [...tasks];
    let updatedTasks = currentTasks.map((task) =>
      task.id == taskId ? { ...task, isDone: !task.isDone } : task,
    );
    setTasks(updatedTasks);
    localStorage.setItem("todos", JSON.stringify(updatedTasks));
  }

  let tasksFilter;
  if (state === "all") tasksFilter = tasks;
  else if (state === "done") tasksFilter = tasks.filter((task) => task.isDone);
  else tasksFilter = tasks.filter((task) => !task.isDone);

  let taskslist = tasksFilter.map((task) => {
    return (
      <Task
        key={task.id}
        task={task}
        onToggle={() => handleToggleTask(task.id)}
      />
    );
  });
  return <>{taskslist}</>;
}
