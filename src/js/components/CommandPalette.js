/**
 * Command Palette & Global Search Modal Component (Ctrl+Shift+P)
 */

import { createElement, getIcon } from '../utils/dom.js';
import { TOOL_CATEGORIES } from './Sidebar.js';

export class CommandPaletteModal {
  constructor(app) {
    this.app = app;
    this.isOpen = false;
    this.selectedIndex = 0;
    this.filteredItems = [];
    this.buildModal();
    this.bindEvents();
  }

  buildModal() {
    this.overlay = createElement('div', { className: 'modal-overlay' });
    this.card = createElement('div', { className: 'command-palette-card' });

    const inputHeader = createElement('div', { className: 'cmd-input-container' }, [
      createElement('span', { innerHTML: getIcon('search') }),
      (this.input = createElement('input', {
        type: 'text',
        className: 'cmd-input',
        placeholder: 'Type a command or search tools (e.g. JSON, JWT, Base64, Rest API)...',
        onInput: (e) => this.filterResults(e.target.value)
      })),
      createElement('span', { className: 'badge', innerText: 'ESC to close' })
    ]);

    this.resultsContainer = createElement('div', { className: 'cmd-results' });

    this.card.appendChild(inputHeader);
    this.card.appendChild(this.resultsContainer);
    this.overlay.appendChild(this.card);
    document.body.appendChild(this.overlay);

    // Close when clicking overlay
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.close();
    });
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      // Ctrl+Shift+P or Cmd+Shift+P or Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'P' || e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        this.toggle();
      } else if (e.key === 'Escape' && this.isOpen) {
        this.close();
      } else if (this.isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.navigate(1);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.navigate(-1);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.executeSelected();
        }
      }
    });
  }

  open() {
    this.isOpen = true;
    this.overlay.classList.add('active');
    this.input.value = '';
    this.input.focus();
    this.filterResults('');
  }

  close() {
    this.isOpen = false;
    this.overlay.classList.remove('active');
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  getAllCommands() {
    const commands = [
      { id: 'cmd-theme', name: 'Toggle Theme (Light / Dark)', category: 'System Command', action: () => this.app.toggleTheme() },
      { id: 'cmd-zen', name: 'Toggle Zen Focus Mode', category: 'System Command', action: () => this.app.toggleZenMode() },
      { id: 'cmd-split', name: 'Toggle Split View Workspace', category: 'System Command', action: () => this.app.tabBar.toggleSplitView() },
      { id: 'cmd-export', name: 'Export Workspace Backup (JSON)', category: 'Data Command', action: () => this.app.exportWorkspace() }
    ];

    TOOL_CATEGORIES.forEach(cat => {
      cat.tools.forEach(tool => {
        commands.push({
          id: tool.id,
          name: tool.name,
          category: cat.label,
          action: () => this.app.openTool(tool.id, tool.name)
        });
      });
    });

    return commands;
  }

  filterResults(query) {
    const all = this.getAllCommands();
    const q = query.toLowerCase().trim();

    this.filteredItems = q
      ? all.filter(c => c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q))
      : all.slice(0, 12);

    this.selectedIndex = 0;
    this.renderResults();
  }

  renderResults() {
    this.resultsContainer.innerHTML = '';
    if (this.filteredItems.length === 0) {
      this.resultsContainer.appendChild(createElement('div', {
        className: 'cmd-item',
        innerText: 'No tools or commands found...'
      }));
      return;
    }

    this.filteredItems.forEach((item, index) => {
      const el = createElement('div', {
        className: `cmd-item ${index === this.selectedIndex ? 'selected' : ''}`,
        onClick: () => {
          this.close();
          item.action();
        }
      }, [
        createElement('span', { innerHTML: getIcon('terminal') }),
        createElement('span', { innerText: item.name, style: 'flex: 1;' }),
        createElement('span', { className: 'badge', innerText: item.category })
      ]);

      this.resultsContainer.appendChild(el);
    });
  }

  navigate(dir) {
    if (this.filteredItems.length === 0) return;
    this.selectedIndex = (this.selectedIndex + dir + this.filteredItems.length) % this.filteredItems.length;
    this.renderResults();
  }

  executeSelected() {
    if (this.filteredItems[this.selectedIndex]) {
      const selected = this.filteredItems[this.selectedIndex];
      this.close();
      selected.action();
    }
  }
}
