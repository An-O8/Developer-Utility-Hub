/**
 * Settings & Theme Customizer Modal Component
 */

import { createElement, getIcon } from '../utils/dom.js';
import { StorageManager } from '../utils/storage.js';
import { Toast } from './Toast.js';

export class SettingsModal {
  constructor(app) {
    this.app = app;
    this.isOpen = false;
    this.buildModal();
  }

  buildModal() {
    this.overlay = createElement('div', { className: 'modal-overlay' });
    this.card = createElement('div', { 
      className: 'command-palette-card',
      style: 'max-width: 540px; padding: 20px;'
    });

    this.overlay.appendChild(this.card);
    document.body.appendChild(this.overlay);

    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.close();
    });
  }

  open() {
    this.isOpen = true;
    this.overlay.classList.add('active');
    this.renderContent();
  }

  close() {
    this.isOpen = false;
    this.overlay.classList.remove('active');
  }

  renderContent() {
    const settings = StorageManager.getSettings();

    this.card.innerHTML = '';

    const header = createElement('div', {
      style: 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;'
    }, [
      createElement('h3', { innerText: 'Workspace Settings & Customizer', style: 'font-size: 1.1rem; font-weight: 700;' }),
      createElement('button', {
        className: 'btn-icon',
        innerHTML: getIcon('x'),
        onClick: () => this.close()
      })
    ]);

    const themeGroup = createElement('div', { className: 'control-group', style: 'margin-bottom: 16px;' }, [
      createElement('label', { className: 'control-label', innerText: 'Color Theme' }),
      createElement('select', {
        className: 'input-field',
        onChange: (e) => {
          this.app.setTheme(e.target.value);
          Toast.success(`Theme updated to ${e.target.value}`);
        }
      }, [
        createElement('option', { value: 'dark', selected: settings.theme === 'dark', innerText: 'Dark Glassmorphism' }),
        createElement('option', { value: 'light', selected: settings.theme === 'light', innerText: 'Light Glassmorphism' })
      ])
    ]);

    const accentGroup = createElement('div', { className: 'control-group', style: 'margin-bottom: 16px;' }, [
      createElement('label', { className: 'control-label', innerText: 'Accent Color Preset' }),
      createElement('div', { style: 'display: flex; gap: 10px; margin-top: 6px;' }, [
        this.createColorChip('indigo', '239, 84%, 67%', settings.accentColor),
        this.createColorChip('violet', '262, 83%, 68%', settings.accentColor),
        this.createColorChip('emerald', '160, 84%, 39%', settings.accentColor),
        this.createColorChip('amber', '38, 92%, 50%', settings.accentColor),
        this.createColorChip('rose', '343, 87%, 62%', settings.accentColor),
        this.createColorChip('cyan', '189, 94%, 43%', settings.accentColor)
      ])
    ]);

    const dataGroup = createElement('div', { className: 'control-group', style: 'margin-bottom: 16px;' }, [
      createElement('label', { className: 'control-label', innerText: 'Workspace Backup & Restore' }),
      createElement('div', { style: 'display: flex; gap: 10px; margin-top: 6px;' }, [
        createElement('button', {
          className: 'btn btn-secondary',
          innerHTML: `${getIcon('download')} Export Backup (JSON)`,
          onClick: () => StorageManager.exportWorkspace()
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerHTML: `${getIcon('fileText')} Import Backup`,
          onClick: () => {
            const input = createElement('input', { type: 'file', accept: '.json' });
            input.onchange = (e) => {
              if (e.target.files[0]) {
                StorageManager.importWorkspace(e.target.files[0], (success, err) => {
                  if (success) {
                    Toast.success('Workspace imported! Reloading...');
                    setTimeout(() => location.reload(), 800);
                  } else {
                    Toast.error(`Import failed: ${err}`);
                  }
                });
              }
            };
            input.click();
          }
        })
      ])
    ]);

    this.card.appendChild(header);
    this.card.appendChild(themeGroup);
    this.card.appendChild(accentGroup);
    this.card.appendChild(dataGroup);
  }

  createColorChip(id, hslValue, currentAccent) {
    return createElement('div', {
      style: `width: 32px; height: 32px; border-radius: 50%; background: hsl(${hslValue}); cursor: pointer; border: ${id === currentAccent ? '3px solid white' : '1px solid transparent'}; box-shadow: var(--shadow-sm);`,
      title: id,
      onClick: () => {
        this.app.setAccentColor(id, hslValue);
        Toast.success(`Accent color changed to ${id}`);
        this.renderContent();
      }
    });
  }
}
