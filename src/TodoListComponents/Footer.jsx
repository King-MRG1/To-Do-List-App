import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState, useContext, useReducer } from "react";
import { TaskContext } from "../Context/TaskContext";
import { useToast } from "../Context/ToastContext";
import Reducer from "../Reducers/TaskReducer";
export default function Footer() {
  let [title, setTitle] = useState("");
  let { tasks, setTasks } = useContext(TaskContext);
  let { showHideToast } = useToast();
  let [tasks2, dispatch] = useReducer(Reducer, []);

  let handleSubmit = () => {
    if (!title.trim()) return;
    handleAddTask(title);
    setTitle("");
  };

  function handleAddTask(title) {
    dispatch({
      type: "added",
      payload: {
        newTitle: title,
      },
    });
    showHideToast("تمت اضافة مهمة جديدة");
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
