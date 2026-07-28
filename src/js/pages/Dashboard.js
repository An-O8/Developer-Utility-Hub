/**
 * Workspace Main Dashboard & Widget Grid Page
 */

import { createElement, getIcon } from '../utils/dom.js';
import { AnalyticsManager } from '../utils/analytics.js';
import { StorageManager } from '../utils/storage.js';
import { Toast } from '../components/Toast.js';

export class DashboardPage {
  constructor(app) {
    this.app = app;
  }

  render() {
    const container = createElement('div', { className: 'tool-container' });

    // Welcome Banner
    const banner = createElement('div', { className: 'glass-card', style: 'padding: 24px; display: flex; justify-content: space-between; align-items: center;' }, [
      createElement('div', {}, [
        createElement('h1', { innerText: 'Welcome back, Developer 👋', style: 'font-size: 1.5rem; font-weight: 700; margin-bottom: 4px;' }),
        createElement('p', { innerText: 'All-in-one browser workspace with 80+ developer tools, API tester, and utilities.', style: 'color: var(--text-muted);' })
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('search')} Search Tools (Ctrl+Shift+P)`,
        onClick: () => this.app.commandPalette.open()
      })
    ]);

    // Dashboard Grid
    const grid = createElement('div', { className: 'dashboard-grid' });

    // Quick Shortcuts Widget
    const quickShortcuts = createElement('div', { className: 'widget-card widget-span-8' }, [
      createElement('div', { style: 'display: flex; justify-content: space-between; align-items: center;' }, [
        createElement('h3', { innerText: '⚡ Quick Launch Tools', style: 'font-size: 1rem; font-weight: 600;' }),
        createElement('span', { className: 'badge badge-accent', innerText: 'Favorites' })
      ]),
      createElement('div', { style: 'display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 10px; margin-top: 8px;' }, [
        this.createLaunchCard('JSON Formatter', 'code', 'json-formatter'),
        this.createLaunchCard('REST API Tester', 'terminal', 'rest-api-tester'),
        this.createLaunchCard('JWT Inspector', 'shield', 'jwt-inspector'),
        this.createLaunchCard('Color & Gradients', 'palette', 'color-gradient-picker'),
        this.createLaunchCard('Regex Tester', 'terminal', 'regex-tester'),
        this.createLaunchCard('UUID & Passwords', 'lock', 'uuid-generator')
      ])
    ]);

    // Analytics Counter Widget
    const stats = AnalyticsManager.getStats();
    const totalUses = Object.values(stats.counts || {}).reduce((a, b) => a + b, 0);

    const analyticsWidget = createElement('div', { className: 'widget-card' }, [
      createElement('h3', { innerText: '📊 Workspace Analytics', style: 'font-size: 1rem; font-weight: 600;' }),
      createElement('div', { style: 'display: flex; flex-direction: column; gap: 12px; margin-top: 8px;' }, [
        createElement('div', { style: 'display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-glass); padding-bottom: 8px;' }, [
          createElement('span', { innerText: 'Total Tools Executed:', style: 'color: var(--text-muted);' }),
          createElement('span', { innerText: totalUses.toString(), style: 'font-weight: 700; color: var(--accent-color);' })
        ]),
        createElement('div', { style: 'display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-glass); padding-bottom: 8px;' }, [
          createElement('span', { innerText: 'Active Workspace Tabs:', style: 'color: var(--text-muted);' }),
          createElement('span', { innerText: this.app.tabBar.tabs.length.toString(), style: 'font-weight: 700;' })
        ]),
        createElement('div', { style: 'display: flex; justify-content: space-between;' }, [
          createElement('span', { innerText: 'System Status:', style: 'color: var(--text-muted);' }),
          createElement('span', { className: 'badge badge-accent', innerText: 'Online 60fps' })
        ])
      ])
    ]);

    // Quick Scratchpad Widget
    const savedScratchpad = StorageManager.getItem('devworkspace_scratchpad', '');
    const scratchpadWidget = createElement('div', { className: 'widget-card widget-span-8' }, [
      createElement('div', { style: 'display: flex; justify-content: space-between; align-items: center;' }, [
        createElement('h3', { innerText: '📝 Quick Scratchpad', style: 'font-size: 1rem; font-weight: 600;' }),
        createElement('button', {
          className: 'btn btn-secondary',
          style: 'padding: 4px 10px; font-size: 0.75rem;',
          innerText: 'Clear',
          onClick: () => {
            scratchpadArea.value = '';
            StorageManager.setItem('devworkspace_scratchpad', '');
            Toast.info('Scratchpad cleared');
          }
        })
      ]),
      (this.scratchpadArea = createElement('textarea', {
        className: 'input-field input-mono',
        style: 'height: 120px; resize: none; margin-top: 8px;',
        placeholder: 'Type quick notes, code snippets, or URLs here... (Autosaved)',
        value: savedScratchpad,
        onInput: (e) => StorageManager.setItem('devworkspace_scratchpad', e.target.value)
      }))
    ]);

    // Recent Activity Timeline Widget
    const timeline = AnalyticsManager.getTimeline().slice(0, 5);
    const timelineWidget = createElement('div', { className: 'widget-card' }, [
      createElement('h3', { innerText: '🕒 Recent Activity', style: 'font-size: 1rem; font-weight: 600;' }),
      createElement('div', { style: 'display: flex; flex-direction: column; gap: 8px; margin-top: 8px;' }, 
        timeline.length > 0 ? timeline.map(item => {
          const timeStr = new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          return createElement('div', {
            style: 'display: flex; justify-content: space-between; font-size: 0.8rem; border-bottom: 1px solid var(--border-glass); padding-bottom: 4px;'
          }, [
            createElement('span', { innerText: item.toolName, style: 'font-weight: 500;' }),
            createElement('span', { innerText: timeStr, style: 'color: var(--text-muted); font-size: 0.75rem;' })
          ]);
        }) : [createElement('span', { innerText: 'No recent tool activity yet.', style: 'color: var(--text-muted); font-size: 0.85rem;' })]
      )
    ]);

    grid.appendChild(quickShortcuts);
    grid.appendChild(analyticsWidget);
    grid.appendChild(scratchpadWidget);
    grid.appendChild(timelineWidget);

    container.appendChild(banner);
    container.appendChild(grid);

    return container;
  }

  createLaunchCard(name, icon, toolId) {
    return createElement('div', {
      className: 'glass-card',
      style: 'padding: 12px; display: flex; align-items: center; gap: 10px; cursor: pointer;',
      onClick: () => this.app.openTool(toolId, name)
    }, [
      createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon(icon) }),
      createElement('span', { innerText: name, style: 'font-size: 0.85rem; font-weight: 600;' })
    ]);
  }
}
