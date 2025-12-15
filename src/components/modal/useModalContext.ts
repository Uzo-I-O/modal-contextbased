import { useContext } from 'react';
import { ModalContext } from './context';
import type { ModalContextType } from './types';

export const useModalContext = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModalContext must be used within a ModalContextProvider');
  }
  return context;
};