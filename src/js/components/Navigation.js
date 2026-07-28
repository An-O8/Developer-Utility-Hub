/**
 * Top Navigation Bar Component
 */

import { createElement, getIcon } from '../utils/dom.js';

export class NavigationBar {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('topbar-nav');
    this.render();
  }

  render() {
    this.el.innerHTML = '';

    const brand = createElement('div', { className: 'topbar-brand' }, [
      createElement('div', { className: 'topbar-logo', innerHTML: getIcon('terminal') }),
      createElement('span', { innerText: 'DevWorkspace' }),
      createElement('span', { className: 'badge badge-accent', innerText: 'PRO' })
    ]);

    const searchTrigger = createElement('div', { 
      className: 'topbar-search-trigger',
      onClick: () => this.app.commandPalette.open()
    }, [
      createElement('span', { innerHTML: getIcon('search') }),
      createElement('span', { innerText: 'Search tools, commands...' }),
      createElement('span', { className: 'topbar-search-shortcut', innerText: 'Ctrl+Shift+P' })
    ]);

    const actions = createElement('div', { className: 'topbar-actions' }, [
      // Zen mode toggle
      createElement('button', {
        className: 'btn-icon',
        title: 'Zen Focus Mode',
        innerHTML: getIcon('maximize'),
        onClick: () => this.app.toggleZenMode()
      }),
      // Split view toggle
      createElement('button', {
        className: 'btn-icon',
        title: 'Toggle Split View',
        innerHTML: getIcon('columns'),
        onClick: () => this.app.tabBar.toggleSplitView()
      }),
      // Theme toggle
      createElement('button', {
        className: 'btn-icon',
        title: 'Toggle Theme',
        innerHTML: this.app.theme === 'dark' ? getIcon('sun') : getIcon('moon'),
        onClick: () => this.app.toggleTheme()
      }),
      // Settings modal
      createElement('button', {
        className: 'btn-icon',
        title: 'Settings & Customization',
        innerHTML: getIcon('settings'),
        onClick: () => this.app.settingsModal.open()
      })
    ]);

    this.el.appendChild(brand);
    this.el.appendChild(searchTrigger);
    this.el.appendChild(actions);
  }

  updateThemeIcon(theme) {
    this.render();
  }
}
