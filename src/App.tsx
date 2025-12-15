import React, { useEffect } from 'react';
import { ModalContextProvider, UniversalModal, ModalRegistry, useModal } from './components/modal';
import { NestedDemo } from './components/demo/NestedDemo';
import { ConfirmModal } from './components/demo/ConfirmModal';
import { UserFormModal } from './components/demo/UserFormModal';
import './App.css';

const AppContent: React.FC = () => {
  const { openRegisteredModal } = useModal();

  const handleTestClick = () => {
    openRegisteredModal('confirm', {
      title: 'Test Modal',
      message: 'If you can see this, the modal system is working!',
    });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '20px',
        backgroundColor: '#242424',
        color: 'white',
        fontSize: '18px',
      }}
    >
      <h1 style={{ color: 'white', fontSize: '32px' }}>MODAL SYSTEM DEMO</h1>
      <button
        onClick={handleTestClick}
        style={{
          padding: '15px 30px',
          fontSize: '16px',
          backgroundColor: '#646cff',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        TEST BUTTON - CLICK ME
      </button>
      <p style={{ color: 'white', marginTop: '20px' }}>
        Click the button above to open a test modal. Below is the deeply nested demo:
      </p>
      <NestedDemo />
    </div>
  );
};

function App() {
  useEffect(() => {
    // Register reusable modals once on app mount
    ModalRegistry.register('confirm', ConfirmModal);
    ModalRegistry.register('userForm', UserFormModal);
  }, []);

  return (
    <ModalContextProvider>
      <AppContent />
      <UniversalModal />
    </ModalContextProvider>
  );
}

export default App;
