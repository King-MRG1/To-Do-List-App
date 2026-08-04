import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import Hearder from "./Header";
import { useContext, useReducer } from "react";
import { TaskContext } from "../Context/TaskContext";
import Typography from "@mui/material/Typography";
import { useToast } from "../Context/ToastContext";
import Reducer from "../Reducers/TaskReducer";
export default function DeleteModal({ task, isOpen, handleClose }) {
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
  let { tasks, setTasks } = useContext(TaskContext);
  let { showHideToast } = useToast();
  let [tasks2, dispatch] = useReducer(Reducer, []);

  function handleDeleteTask(id) {
    // let updatedTasks = tasks.filter((task) => {
    //   return task.id !== id;
    // });
    // setTasks(updatedTasks);
    // localStorage.setItem("todos", JSON.stringify(updatedTasks));
    dispatch({
      type: "deleted",
      payload: {
        id: id,
      },
    });
    showHideToast("تم الحذف بنجاح");
  }
  return (
    <Modal
      open={isOpen}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Hearder title="حذف المهمة" />
        <Button
          variant="contained"
          onClick={handleClose}
          sx={{
            backgroundColor: "white",
            height: "50px",
            width: "45%",
            color: "black",
            marginLeft: "15px",
            fontSize: "30px",
          }}
        >
          <Typography sx={{ fontSize: "30px" }}>الغاء</Typography>
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            handleDeleteTask(task.id);
            handleClose();
          }}
          sx={{
            backgroundColor: "primary.Button",
            height: "50px",
            width: "45%",
            color: "white",
            marginLeft: "15px",
          }}
        >
          <Typography sx={{ fontSize: "30px" }}>حذف</Typography>
        </Button>
      </Box>
    </Modal>
  );
}
