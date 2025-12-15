import type React from 'react';

export interface ModalConfig {
  id: string;
  component: React.ComponentType<any>;
  props?: Record<string, any>;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

export interface ModalContextType {
  modals: ModalConfig[];
  openModal: (config: Omit<ModalConfig, 'id'>) => string;
  closeModal: (id: string) => void;
  closeAllModals: () => void;
  updateModal: (id: string, updates: Partial<ModalConfig>) => void;
}

export interface ModalRegistryItem {
  name: string;
  component: React.ComponentType<any>;
  defaultProps?: Record<string, any>;
}