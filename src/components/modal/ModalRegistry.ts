import type { ModalRegistryItem } from './types';

class ModalRegistryClass {
  private registry: Map<string, ModalRegistryItem> = new Map();

  register(name: string, component: React.ComponentType<any>, defaultProps?: Record<string, any>): void {
    if (this.registry.has(name)) {
      console.warn(`Modal "${name}" is already registered. Overwriting existing registration.`);
    }
    
    this.registry.set(name, {
      name,
      component,
      defaultProps,
    });
  }

  get(name: string): ModalRegistryItem | undefined {
    return this.registry.get(name);
  }

  unregister(name: string): boolean {
    return this.registry.delete(name);
  }

  list(): ModalRegistryItem[] {
    return Array.from(this.registry.values());
  }

  clear(): void {
    this.registry.clear();
  }

  has(name: string): boolean {
    return this.registry.has(name);
  }
}

export const ModalRegistry = new ModalRegistryClass();