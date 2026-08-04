import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export default function SimpleSnackbar({ open, message }) {
  return (
    <div>
      <Snackbar open={open} autoHideDuration={6000}>
        <Alert
          severity="success"
          variant="filled"
          sx={{ width: "100%", fontWeight: "400", fontSize: "20px" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </div>
  );
}
