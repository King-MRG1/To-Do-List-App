import "./App.css";
import { grey, lightBlue, red } from "@mui/material/colors";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TaskContext } from "./Context/TaskContext";
import { useState, useContext, useEffect } from "react";
import TodoList from "./TodoListComponents/TodoList";
function App() {
  const theme = createTheme({
    palette: {
      primary: {
        main: grey[50],
        taskBox: lightBlue[800],
        Button: red[900],
      },
      secondary: {
        main: lightBlue[500],
      },
    },
    typography: {
      fontFamily: ["Lateef"],
    },
  });

  let tasksContext = useContext(TaskContext);
  let [tasks, setTasks] = useState(tasksContext);
  useEffect(() => {
    let StorageTodo = JSON.parse(localStorage.getItem("todos"));
    if (StorageTodo != null) setTasks(StorageTodo);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <TaskContext.Provider
        value={{
          tasks,
          setTasks,
        }}
      >
        <TodoList />
      </TaskContext.Provider>
    </ThemeProvider>
  );
}

export default App;
