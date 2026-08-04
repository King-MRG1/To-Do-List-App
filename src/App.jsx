import "./App.css";
import { grey, lightBlue, red } from "@mui/material/colors";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TaskContext } from "./Context/TaskContext";
import { ToastProvider } from "./Context/ToastContext";
import { useState, useContext, useEffect, useReducer } from "react";
import TodoList from "./TodoListComponents/TodoList";
import Reducer from "./Reducers/TaskReducer";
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
  let [tasks2, dispatch] = useReducer(Reducer, []);

  useEffect(() => {
    dispatch({ type: "get" });
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <TaskContext.Provider
          value={{
            tasks,
            setTasks,
          }}
        >
          <TodoList />
        </TaskContext.Provider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
