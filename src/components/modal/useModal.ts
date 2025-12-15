import { useCallback } from 'react';
import { useModalContext } from './useModalContext';
import { ModalRegistry } from './ModalRegistry';
import type { ModalConfig } from './types';

interface UseModalReturn {
  openModal: (config: Omit<ModalConfig, 'id'>) => string;
  openRegisteredModal: (name: string, props?: Record<string, any>) => string;
  closeModal: (id: string) => void;
  closeAllModals: () => void;
  updateModal: (id: string, updates: Partial<ModalConfig>) => void;
  modals: ModalConfig[];
}

export const useModal = (): UseModalReturn => {
  const context = useModalContext();

  const openRegisteredModal = useCallback((name: string, props?: Record<string, any>): string => {
    const registryItem = ModalRegistry.get(name);
    if (!registryItem) {
      throw new Error(`Modal "${name}" is not registered. Please register it first.`);
    }

    const mergedProps = {
      ...registryItem.defaultProps,
      ...props,
    };

    return context.openModal({
      component: registryItem.component,
      props: mergedProps,
    });
  }, [context]);

  return {
    openModal: context.openModal,
    openRegisteredModal,
    closeModal: context.closeModal,
    closeAllModals: context.closeAllModals,
    updateModal: context.updateModal,
    modals: context.modals,
  };
};