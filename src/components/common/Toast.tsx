import React from "react";
import { cn } from "@/lib/utils";
import { ToastContainer, toast, Slide, ToastOptions } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const defaultToastOptions: ToastOptions = {
  position: "top-right",
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  transition: Slide,
};

const Toast: React.FC = () => {
  return (
    <ToastContainer className={cn("z-50")} />
  );
};

const useToast = () => {
  const showToast = (message: string, options?: ToastOptions) => {
    toast(message, { ...defaultToastOptions, ...options });
  };

  const showSuccess = (message: string, options?: ToastOptions) => {
    toast.success(message, { ...defaultToastOptions, ...options });
  };

  const showError = (message: string, options?: ToastOptions) => {
    toast.error(message, { ...defaultToastOptions, ...options });
  };

  const showInfo = (message: string, options?: ToastOptions) => {
    toast.info(message, { ...defaultToastOptions, ...options });
  };

  const showWarning = (message: string, options?: ToastOptions) => {
    toast.warn(message, { ...defaultToastOptions, ...options });
  };

  return { showToast, showSuccess, showError, showInfo, showWarning };
};

export { Toast, useToast };
