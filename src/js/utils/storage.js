/**
 * Workspace Storage & Persistence Manager
 */

const STORAGE_KEYS = {
  SETTINGS: 'devworkspace_settings',
  OPEN_TABS: 'devworkspace_open_tabs',
  ACTIVE_TAB: 'devworkspace_active_tab',
  DOCK_PINNED: 'devworkspace_dock_pinned',
  TODOS: 'devworkspace_todos',
  KANBAN: 'devworkspace_kanban',
  STICKY_NOTES: 'devworkspace_sticky_notes',
  SNIPPETS: 'devworkspace_snippets',
  BOOKMARKS: 'devworkspace_bookmarks',
  SCRATCHPAD: 'devworkspace_scratchpad',
  ANALYTICS: 'devworkspace_analytics'
};

const DEFAULT_SETTINGS = {
  theme: 'dark',
  accentColor: 'indigo', // indigo, violet, emerald, amber, rose, cyan
  fontSize: '14px',
  monoFont: 'JetBrains Mono',
  glassOpacity: 'medium',
  soundFx: false,
  dockPosition: 'bottom'
};

export class StorageManager {
  static getSettings() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch (e) {
      return DEFAULT_SETTINGS;
    }
  }

  static saveSettings(settings) {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  }

  static getItem(key, defaultValue = null) {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  }

  static setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Failed to save ${key}:`, e);
    }
  }

  static exportWorkspace() {
    const backup = {};
    Object.values(STORAGE_KEYS).forEach(key => {
      try {
        const val = localStorage.getItem(key);
        if (val) backup[key] = JSON.parse(val);
      } catch (e) {}
    });
    
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `devworkspace-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  static importWorkspace(file, callback) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        Object.keys(data).forEach(key => {
          localStorage.setItem(key, JSON.stringify(data[key]));
        });
        if (callback) callback(true);
      } catch (err) {
        if (callback) callback(false, err.message);
      }
    };
    reader.readAsText(file);
  }
}
