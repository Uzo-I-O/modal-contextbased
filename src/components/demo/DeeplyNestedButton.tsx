import React from 'react';
import { useModal } from '../modal';

// This component is deeply nested and demonstrates opening modals without prop drilling
export const DeeplyNestedButton: React.FC = () => {
  const { openRegisteredModal, openModal } = useModal();

  const handleOpenConfirm = () => {
    openRegisteredModal('confirm', {
      title: 'Delete Item',
      message: 'Are you sure you want to delete this item? This action cannot be undone.',
      onConfirm: () => {
        console.log('Item deleted!');
        alert('Item deleted successfully!');
      },
      onCancel: () => {
        console.log('Delete cancelled');
      },
    });
  };

  const handleOpenUserForm = () => {
    openRegisteredModal('userForm', {
      initialData: { name: 'John Doe', email: 'john@example.com' },
      onSubmit: (data: { name: string; email: string }) => {
        console.log('User data submitted:', data);
        alert(`User saved: ${data.name} (${data.email})`);
      },
    });
  };

  const handleOpenCustomModal = () => {
    openModal({
      component: ({ onClose }: { onClose?: () => void }) => (
        <div style={{
          backgroundColor: 'white',
          padding: '32px',
          borderRadius: '8px',
          textAlign: 'center',
          minWidth: '300px',
        }}>
          <h3 style={{ margin: '0 0 16px 0', color: '#333' }}>Custom Modal</h3>
          <p style={{ margin: '0 0 24px 0', color: '#666' }}>
            This modal was created inline without registration!
          </p>
          <button
            onClick={onClose}
            style={{
              padding: '10px 20px',
              border: 'none',
              borderRadius: '4px',
              backgroundColor: '#007bff',
              color: 'white',
              cursor: 'pointer',
            }}
          >
            Close
          </button>
        </div>
      ),
    });
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#666', 
      border: '2px dashed #888',
      borderRadius: '8px',
      margin: '16px',
    }}>
      <h4 style={{ margin: '0 0 16px 0', color: '#fff' }}>
        🎯 Deeply Nested Component (No Prop Drilling!)
      </h4>
      <p style={{ margin: '0 0 16px 0', color: '#ccc', fontSize: '14px' }}>
        This component is deeply nested but can open modals directly using the modal context.
      </p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button
          onClick={handleOpenConfirm}
          style={{
            padding: '10px 16px',
            border: 'none',
            borderRadius: '4px',
            backgroundColor: '#dc3545',
            color: 'white',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          Open Confirm Modal
        </button>
        <button
          onClick={handleOpenUserForm}
          style={{
            padding: '10px 16px',
            border: 'none',
            borderRadius: '4px',
            backgroundColor: '#28a745',
            color: 'white',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          Open User Form
        </button>
        <button
          onClick={handleOpenCustomModal}
          style={{
            padding: '10px 16px',
            border: 'none',
            borderRadius: '4px',
            backgroundColor: '#17a2b8',
            color: 'white',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          Open Custom Modal
        </button>
      </div>
    </div>
  );
};