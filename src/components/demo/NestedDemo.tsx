import React from 'react';
import { DeeplyNestedButton } from './DeeplyNestedButton';

// Intermediate wrapper components to demonstrate nesting
const Level3Component: React.FC = () => (
  <div style={{ padding: '16px', backgroundColor: '#555', borderRadius: '4px', margin: '8px' }}>
    <h5 style={{ margin: '0 0 8px 0', color: '#fff' }}>📍 Level 3 Component</h5>
    <DeeplyNestedButton />
  </div>
);

const Level2Component: React.FC = () => (
  <div style={{ padding: '16px', backgroundColor: '#444', borderRadius: '4px', margin: '8px' }}>
    <h4 style={{ margin: '0 0 12px 0', color: '#fff' }}>📍 Level 2 Component</h4>
    <Level3Component />
  </div>
);

const Level1Component: React.FC = () => (
  <div style={{ padding: '16px', backgroundColor: '#333', border: '1px solid #555', borderRadius: '4px', margin: '8px' }}>
    <h3 style={{ margin: '0 0 12px 0', color: '#fff' }}>📍 Level 1 Component</h3>
    <Level2Component />
  </div>
);

export const NestedDemo: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ margin: '0 0 16px 0', color: 'white' }}>
        🚀 Context-Based Modal System Demo
      </h2>
      <p style={{ margin: '0 0 20px 0', color: '#ccc', lineHeight: '1.6' }}>
        This demo shows how modals can be opened from deeply nested components without 
        passing props down through multiple levels (no prop drilling). The button that 
        opens the modals is nested 4 levels deep!
      </p>
      <Level1Component />
    </div>
  );
};