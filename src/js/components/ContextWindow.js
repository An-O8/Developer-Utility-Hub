/**
 * Custom Right-Click Context Menu Component
 */

import { createElement, getIcon } from '../utils/dom.js';
import { Toast } from './Toast.js';

export class ContextMenu {
  constructor(app) {
    this.app = app;
    this.menu = createElement('div', { id: 'context-menu' });
    document.body.appendChild(this.menu);
    this.bindEvents();
  }

  bindEvents() {
    window.addEventListener('contextmenu', (e) => {
      // Show custom context menu for code boxes and stage
      e.preventDefault();
      this.open(e.clientX, e.clientY);
    });

    window.addEventListener('click', () => this.close());
  }

  open(x, y) {
    this.menu.style.left = `${x}px`;
    this.menu.style.top = `${y}px`;
    this.menu.style.display = 'block';

    this.menu.innerHTML = '';
    const items = [
      {
        label: 'Copy Selected Text',
        icon: 'copy',
        action: () => {
          const selected = window.getSelection().toString();
          if (selected) {
            navigator.clipboard.writeText(selected);
            Toast.success('Text copied to clipboard!');
          } else {
            Toast.info('No text selected');
          }
        }
      },
      {
        label: 'Format Active Code',
        icon: 'code',
        action: () => {
          this.app.triggerFormatActive();
        }
      },
      {
        label: 'Toggle Split Workspace',
        icon: 'columns',
        action: () => this.app.tabBar.toggleSplitView()
      },
      {
        label: 'Toggle Zen Mode',
        icon: 'maximize',
        action: () => this.app.toggleZenMode()
      }
    ];

    items.forEach(item => {
      const el = createElement('div', {
        className: 'context-menu-item',
        onClick: item.action
      }, [
        createElement('span', { innerHTML: getIcon(item.icon) }),
        createElement('span', { innerText: item.label })
      ]);
      this.menu.appendChild(el);
    });
  }

  close() {
    this.menu.style.display = 'none';
  }
}
