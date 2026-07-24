import "./Task.css";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import EditModal from "./EditModel";
import DeleteModal from "./DeleteModal";
import Typography from "@mui/material/Typography";
export default function Task({ task, onToggle }) {
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const handleEditOpen = () => setOpenEdit(true);
  const handleEditClose = () => setOpenEdit(false);
  const handleDeleteOpen = () => setOpenDelete(true);
  const handleDeleteClose = () => setOpenDelete(false);
  return (
    <>
      <Box
        className="task-box"
        component="section"
        sx={{
          bgcolor: "primary.taskBox",
          flexGrow: 1,
        }}
      >
        <Grid container spacing={0} sx={{ alignItems: "center" }}>
          <Grid size={8}>
            <div className="task-containt">
              <Typography
                variant="h2"
                sx={{ textDecoration: task.isDone ? "line-through" : "none" }}
              >
                {task.title}
              </Typography>
              <Typography
                variant="h5"
                sx={{ textDecoration: task.isDone ? "line-through" : "none" }}
              >
                {task.description}
              </Typography>
            </div>
          </Grid>
          <Grid size={4}>
            <div className="task-icons">
              <Checkbox
                icon={<CheckCircleOutlineOutlinedIcon fontSize="large" />}
                checkedIcon={<CheckCircleIcon fontSize="large" />}
                color="success"
                checked={task.isDone}
                onChange={onToggle}
              />
              <IconButton
                className="button-icon warning"
                aria-label="edit"
                color="warning"
                onClick={handleEditOpen}
              >
                <EditOutlinedIcon fontSize="medium" />
              </IconButton>
              <IconButton
                className="button-icon error"
                aria-label="delete"
                color="error"
                onClick={handleDeleteOpen}
              >
                <DeleteIcon fontSize="medium" />
              </IconButton>
            </div>
          </Grid>
        </Grid>
      </Box>
      <EditModal id={task.id} isOpen={openEdit} handleClose={handleEditClose} />
      <DeleteModal
        id={task.id}
        isOpen={openDelete}
        handleClose={handleDeleteClose}
      />
    </>
  );
}
