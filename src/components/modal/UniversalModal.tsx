import React, { useEffect, useCallback } from 'react';
import { useModalContext } from './useModalContext';
import './UniversalModal.css';

export const UniversalModal: React.FC = () => {
  const { modals, closeModal } = useModalContext();

  const handleEscape = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      const topModal = modals[modals.length - 1];
      if (topModal && topModal.closeOnEscape) {
        closeModal(topModal.id);
      }
    }
  }, [modals, closeModal]);

  useEffect(() => {
    if (modals.length > 0) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'unset';
      };
    }
  }, [modals.length, handleEscape]);

  if (modals.length === 0) {
    return null;
  }

  return (
    <>
      {modals.map((modal, index) => {
        const Component = modal.component;
        const zIndex = 1000 + index;
        
        const handleOverlayClick = (event: React.MouseEvent) => {
          if (event.target === event.currentTarget && modal.closeOnOverlayClick) {
            closeModal(modal.id);
          }
        };

        return (
          <div
            key={modal.id}
            className="modal-overlay"
            style={{ zIndex }}
            onClick={handleOverlayClick}
          >
            <div className="modal-content">
              <Component 
                {...modal.props} 
                onClose={() => closeModal(modal.id)}
                modalId={modal.id}
              />
            </div>
          </div>
        );
      })}
    </>
  );
};