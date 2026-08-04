export default function Reducer(currentTasks, action) {
  switch (action.type) {
    case "added": {
      let newTask = {
        id: crypto.randomUUID(),
        title: action.payload.newTitle,
        isDone: false,
      };
      let updatedTasks = [...currentTasks, newTask];
      localStorage.setItem("todos", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    case "checked": {
      let updatedTasks = currentTasks.map((task) =>
        task.id == action.payload.id ? { ...task, isDone: !task.isDone } : task,
      );
      localStorage.setItem("todos", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    case "updated": {
      let { id, updatedTitle, updatedDescription } = action.payload;
      let updatedTasks = currentTasks.map((task) => {
        if (task.id == id) {
          let updateTask = {
            ...task,
            title: updatedTitle,
            description: updatedDescription,
          };
          return updateTask;
        } else return task;
      });
      localStorage.setItem("todos", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    case "deleted": {
      let updatedTasks = currentTasks.filter((task) => {
        return task.id !== action.payload.id;
      });
      localStorage.setItem("todos", JSON.stringify(updatedTasks));
      return updatedTasks;
    }
    case "get": {
      let StorageTodo = JSON.parse(localStorage.getItem("todos"));
      if (StorageTodo != null) return StorageTodo;
      return [];
    }
    default: {
      throw Error("Unknown Action: " + action.type);
    }
  }
}
