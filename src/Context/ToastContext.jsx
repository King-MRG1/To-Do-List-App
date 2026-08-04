import { createContext, useContext, useState } from "react";
import MySnackBar from "../MySnackBar";
let ToastContext = createContext({});
export let ToastProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  let [message, setMessage] = useState();

  function showHideToast(message) {
    setOpen(true);
    setMessage(message);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }
  return (
    <ToastContext.Provider value={{ showHideToast }}>
      <MySnackBar open={open} message={message} />
      {children}
    </ToastContext.Provider>
  );
};
export const useToast = () => {
  return useContext(ToastContext);
};
