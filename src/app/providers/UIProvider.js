"use client";
import React, { createContext, useState, useContext } from 'react';
import { MotionConfig } from 'framer-motion';

const UIContext = createContext();

export const useUI = () => useContext(UIContext);

export const UIProvider = ({ children }) => {
  const [panelState, setPanelState] = useState({
    howItWorks: false,
    about: false,
  });

  const [modalState, setModalState] = useState({
    auth: false,
    isRegister: false,
  });

  const openPanel = (panel) => setPanelState(prev => ({ ...prev, [panel]: true }));
  const closePanel = (panel) => setPanelState(prev => ({ ...prev, [panel]: false }));
  const togglePanel = (panel) => setPanelState(prev => ({ ...prev, [panel]: !prev[panel] }));

  const openModal = (register = false) => setModalState({ auth: true, isRegister: register });
  const closeModal = () => setModalState({ auth: false, isRegister: false });

  const value = {
    panelState,
    openPanel,
    closePanel,
    togglePanel,
    modalState,
    openModal,
    closeModal,
  };

  return <UIContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </UIContext.Provider>;
};
