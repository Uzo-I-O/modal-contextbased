# Context-Based Single Modal Rendering System

A React TypeScript modal system that enables opening modals from deeply nested components without prop drilling, using React Context and a centralized modal registry.

## 🚀 Features

- **No Prop Drilling**: Open modals from any component without passing props through parent components
- **Universal Modal Container**: Single modal container that handles all modal rendering
- **Modal Registry**: Register modal components for easy reuse across the application
- **Multiple Modal Support**: Support for stacking multiple modals with proper z-index management
- **Keyboard & Overlay Controls**: ESC key and overlay click to close modals
- **TypeScript Support**: Full type safety for modal configurations and props

## 📁 Project Structure

```
src/
├── components/
│   ├── modal/
│   │   ├── ModalContext.tsx      # Context provider and hook
│   │   ├── useModal.ts           # Custom hook for modal operations
│   │   ├── UniversalModal.tsx    # Universal modal renderer
│   │   ├── UniversalModal.css    # Modal styling
│   │   ├── ModalRegistry.ts      # Modal component registry
│   │   ├── types.ts              # TypeScript type definitions
│   │   └── index.ts              # Barrel exports
│   └── demo/
│       ├── NestedDemo.tsx        # Demo component showing nested structure
│       ├── DeeplyNestedButton.tsx # Deeply nested button component
│       ├── ConfirmModal.tsx      # Example confirm dialog modal
│       └── UserFormModal.tsx     # Example form modal
└── App.tsx                       # Main application with modal setup
```

## 🔧 Core Components

### 1. ModalContextProvider
The main context provider that manages modal state globally:
- Tracks active modals
- Provides modal CRUD operations
- Handles modal stacking with proper z-index

### 2. useModal() Hook
Custom hook providing modal operations:
```typescript
const { 
  openModal,           // Open modal with component
  openRegisteredModal, // Open pre-registered modal
  closeModal,          // Close specific modal
  closeAllModals,      // Close all modals
  updateModal,         // Update modal props
  modals              // Current active modals
} = useModal();
```

### 3. UniversalModal
Single modal container that:
- Renders all active modals
- Handles overlay clicks and ESC key events
- Manages body scroll locking
- Provides smooth enter animations

### 4. ModalRegistry
Global registry for modal components:
```typescript
ModalRegistry.register('confirm', ConfirmModal, defaultProps);
ModalRegistry.get('confirm');
ModalRegistry.unregister('confirm');
```

## 🎯 Usage Examples

### Basic Modal Opening
```typescript
const { openModal } = useModal();

const handleClick = () => {
  openModal({
    component: MyModalComponent,
    props: { title: 'Hello World' }
  });
};
```

### Using Registered Modals
```typescript
const { openRegisteredModal } = useModal();

const handleClick = () => {
  openRegisteredModal('confirm', {
    title: 'Delete Item',
    message: 'Are you sure?',
    onConfirm: () => console.log('Confirmed!')
  });
};
```

### Modal Component Interface
Modal components receive these props:
```typescript
interface ModalProps {
  onClose?: () => void;    // Function to close the modal
  modalId?: string;        // Unique modal ID
  // ... your custom props
}
```

## 🏃‍♂️ Demo Flow

The demo showcases:
1. **Deeply Nested Button**: A button nested 4 levels deep in component hierarchy
2. **No Prop Drilling**: The button can open modals without any props passed through parent components
3. **Multiple Modal Types**: 
   - Confirmation dialog
   - User form modal  
   - Custom inline modal
4. **Context-Based**: All modal operations use React Context for state management

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Build
```bash
npm run build
```

## 🎨 Customization

### Styling
Modify `UniversalModal.css` to customize:
- Modal overlay appearance
- Modal container styling
- Animation effects

### Adding New Modal Types
1. Create your modal component
2. Register it in the ModalRegistry
3. Use via `openRegisteredModal()`

```typescript
// 1. Create component
const AlertModal = ({ message, onClose }) => (
  <div className="alert-modal">
    <p>{message}</p>
    <button onClick={onClose}>OK</button>
  </div>
);

// 2. Register
ModalRegistry.register('alert', AlertModal);

// 3. Use
openRegisteredModal('alert', { message: 'Hello!' });
```

## 🔒 Type Safety

Full TypeScript support with:
- `ModalConfig` - Modal configuration interface
- `ModalContextType` - Context type definition  
- `ModalRegistryItem` - Registry item structure
- Generic support for custom modal prop types

## 🛠️ Original Vite Template

This project was bootstrapped with Vite + React + TypeScript template.

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
