/**
 * Workspace Tab Bar Component
 */

import { createElement, getIcon } from '../utils/dom.js';

export class TabBarNav {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('tabbar-container');
    this.tabs = [{ id: 'dashboard', title: 'Dashboard' }];
    this.activeTabId = 'dashboard';
    this.splitView = false;
    this.splitTabId = null;
    this.render();
  }

  openTab(id, title) {
    const existing = this.tabs.find(t => t.id === id);
    if (!existing) {
      this.tabs.push({ id, title });
    }
    this.activeTabId = id;
    this.render();
  }

  closeTab(id, e) {
    if (e) e.stopPropagation();
    if (this.tabs.length <= 1) return; // keep at least 1 tab

    this.tabs = this.tabs.filter(t => t.id !== id);
    if (this.activeTabId === id) {
      this.activeTabId = this.tabs[this.tabs.length - 1].id;
    }
    if (this.splitTabId === id) {
      this.splitTabId = null;
      this.splitView = false;
    }
    this.app.switchTab(this.activeTabId);
    this.render();
  }

  toggleSplitView() {
    this.splitView = !this.splitView;
    if (this.splitView && this.tabs.length > 1) {
      this.splitTabId = this.tabs.find(t => t.id !== this.activeTabId)?.id || this.activeTabId;
    } else {
      this.splitView = false;
      this.splitTabId = null;
    }
    this.app.renderActiveWorkspace();
    this.render();
  }

  render() {
    this.el.innerHTML = '';

    this.tabs.forEach(tab => {
      const isActive = tab.id === this.activeTabId;
      const tabEl = createElement('div', {
        className: `tab-item ${isActive ? 'active' : ''}`,
        onClick: () => {
          this.activeTabId = tab.id;
          this.app.switchTab(tab.id);
          this.render();
        }
      }, [
        createElement('span', { className: 'tab-title', innerText: tab.title }),
        this.tabs.length > 1 ? createElement('span', {
          className: 'tab-close',
          innerHTML: getIcon('x'),
          onClick: (e) => this.closeTab(tab.id, e)
        }) : null
      ].filter(Boolean));

      this.el.appendChild(tabEl);
    });

    // Split View Status Indicator
    if (this.splitView) {
      const splitBadge = createElement('span', {
        className: 'badge badge-accent',
        innerText: 'Split View Enabled',
        style: 'margin-left: auto;'
      });
      this.el.appendChild(splitBadge);
    }
  }
}
