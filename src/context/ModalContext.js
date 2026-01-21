"use client";
import { createContext, useContext, useState } from "react";

const ModalContext = createContext(null);

export const ModalProvider = ({ children }) => {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const openJoinModal = () => setIsJoinModalOpen(true);
  const closeJoinModal = () => setIsJoinModalOpen(false);

  return (
    <ModalContext.Provider
      value={{ isJoinModalOpen, openJoinModal, closeJoinModal }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useJoinModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useJoinModal must be used within ModalProvider");
  }
  return context;
};
