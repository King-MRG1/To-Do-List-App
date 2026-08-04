import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Hearder from "./Header";
import { useContext, useReducer, useState } from "react";
import { TaskContext } from "../Context/TaskContext";
import Typography from "@mui/material/Typography";
import { useToast } from "../Context/ToastContext";
import Reducer from "../Reducers/TaskReducer";
export default function EditModal({ task, isOpen, handleClose }) {
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };
  let sx = {
    "& .Mui-focused": { color: "black !important" },
    "& .MuiInputLabel-root": { color: "black", fontSize: "25px" },
    fontSize: "30px",
  };
  let [title, setTitle] = useState("");
  let [description, setDescription] = useState("");
  let { tasks, setTasks } = useContext(TaskContext);
  let { showHideToast } = useToast();
  let [tasks2, dispatch] = useReducer(Reducer, []);

  function handleSubmit(id) {
    if (!title.trim() && !description.trim()) return handleClose();
    handleUpdateTask(id, title, description);
    setTitle("");
    setDescription("");
    handleClose();
  }

  function handleUpdateTask(id, title, description) {
    dispatch({
      type: "updated",
      payload: { id: id, updatedTitle: title, updatedDescription: description },
    });
    showHideToast("تم التعديل بنجاح");
  }

  return (
    <Modal
      open={isOpen}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Hearder title="تعديل المهمة" />
        <TextField
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          id="standard-basic"
          label="عنوان المهمة"
          variant="standard"
          sx={sx}
        />
        <br />
        <br />
        <TextField
          fullWidth
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          id="standard-basic"
          label="تفاصيل المهمة"
          variant="standard"
          multiline
          sx={sx}
        />
        <br />
        <br />
        <Button
          variant="contained"
          onClick={() => {
            setTitle("");
            setDescription("");
            handleClose();
          }}
          sx={{
            backgroundColor: "white",
            height: "50px",
            width: "48%",
            color: "black",
          }}
        >
          <Typography sx={{ fontSize: "30px" }}>الغاء</Typography>
        </Button>
        <Button
          variant="contained"
          onClick={() => handleSubmit(task.id)}
          sx={{
            backgroundColor: "primary.Button",
            height: "50px",
            width: "48%",
            color: "white",
            marginLeft: "15px",
          }}
        >
          <Typography sx={{ fontSize: "30px" }}>تعديل</Typography>
        </Button>
      </Box>
    </Modal>
  );
}
