/**
 * Floating Glass Dock Component
 */

import { createElement, getIcon } from '../utils/dom.js';

const DOCK_PINNED_DEFAULT = [
  { id: 'dashboard', name: 'Dashboard', icon: 'dashboard' },
  { id: 'json-formatter', name: 'JSON Tools', icon: 'code' },
  { id: 'rest-api-tester', name: 'REST API Tester', icon: 'terminal' },
  { id: 'regex-tester', name: 'Regex Tester', icon: 'terminal' },
  { id: 'uuid-generator', name: 'UUID & Passwords', icon: 'lock' },
  { id: 'color-gradient-picker', name: 'Color & Gradients', icon: 'palette' },
  { id: 'todo-kanban', name: 'Kanban Board', icon: 'checkSquare' }
];

export class DockNav {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('dock-container');
    this.render();
  }

  render() {
    this.el.innerHTML = '';

    const bar = createElement('div', { className: 'dock-bar' });

    DOCK_PINNED_DEFAULT.forEach(item => {
      const isSelected = this.app.activeToolId === item.id;
      const dockItem = createElement('div', {
        className: `dock-item ${isSelected ? 'active' : ''}`,
        title: item.name,
        onClick: () => this.app.openTool(item.id, item.name)
      }, [
        createElement('span', { innerHTML: getIcon(item.icon) })
      ]);

      bar.appendChild(dockItem);
    });

    this.el.appendChild(bar);
  }

  updateActive(toolId) {
    this.render();
  }
}
