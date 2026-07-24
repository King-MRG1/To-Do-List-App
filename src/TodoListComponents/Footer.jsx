import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState, useContext } from "react";
import { TaskContext } from "../Context/TaskContext";
export default function Footer() {
  let [title, setTitle] = useState("");
  let { tasks, setTasks } = useContext(TaskContext);

  let handleSubmit = () => {
    if (!title.trim()) return;
    handleAddTask(title);
    setTitle("");
  };

  function handleAddTask(title) {
    let newTask = {
      id: crypto.randomUUID(),
      title: title,
      isDone: false,
    };
    let updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem("todos", JSON.stringify(updatedTasks));
  }

  return (
    <Container
      maxWidth="md"
      style={{
        padding: " 30px 5px 0",
      }}
    >
      <Grid container spacing={1} sx={{ alignItems: "center" }}>
        <Grid size={9}>
          <input
            placeholder="ادخل عنوان المهمة"
            style={{
              width: "95%",
              height: "50px",
              backgroundColor: "white",
              padding: "10px",
              borderRadius: "10px",
              border: "solid 1px black",
              color: "black",
              fontSize: "30px",
              fontWeight: "normal",
            }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Grid>
        <Grid size={3}>
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              backgroundColor: "primary.Button",
              height: "60px",
              width: "100%",
              color: "white",
              fontFamily: "Lateef",
              fontWeight: "700",
              fontSize: "25px",
            }}
            disabled={title.length == 0}
          >
            <Typography variant="h5">أضف مهمة جديدة</Typography>
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
}
