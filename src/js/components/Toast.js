/**
 * Toast Notification System
 */

import { createElement, getIcon } from '../utils/dom.js';

class ToastSystem {
  constructor() {
    this.container = document.getElementById('toast-container');
    if (!this.container) {
      this.container = createElement('div', { id: 'toast-container' });
      document.body.appendChild(this.container);
    }
  }

  show(message, type = 'info', duration = 3000) {
    const icon = type === 'success' ? getIcon('check') : type === 'error' ? getIcon('x') : getIcon('search');
    const toast = createElement('div', { className: `toast-msg ${type}` }, [
      createElement('span', { innerHTML: icon }),
      createElement('span', { innerText: message })
    ]);

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  success(msg) { this.show(msg, 'success'); }
  error(msg) { this.show(msg, 'error'); }
  info(msg) { this.show(msg, 'info'); }
}

export const Toast = new ToastSystem();
