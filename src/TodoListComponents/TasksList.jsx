import Task from "./Task";
import { useContext } from "react";
import { TaskContext } from "../Context/TaskContext";
import { useToast } from "../Context/ToastContext";
export default function TasksList({ state }) {
  let { tasks, dispatch } = useContext(TaskContext);
  let { showHideToast } = useToast();

  function handleToggleTask(taskId) {
    dispatch({ type: "checked", payload: { id: taskId } });

    showHideToast("تم التعديل بنجاح");
  }

  let doneTasks = tasks.filter((task) => {
    return task.isDone;
  });

  let notDoneFilter = tasks.filter((task) => {
    return !task.isDone;
  });

  let filteredTasks;
  if (state === "all") filteredTasks = tasks;
  else if (state === "done") filteredTasks = doneTasks;
  else filteredTasks = notDoneFilter;

  let taskslist = filteredTasks.map((task) => {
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
