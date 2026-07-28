/**
 * Main Application Orchestrator & Controller
 */

import { StorageManager } from './utils/storage.js';
import { AnalyticsManager } from './utils/analytics.js';
import { Toast } from './components/Toast.js';
import { NavigationBar } from './components/Navigation.js';
import { SidebarNav } from './components/Sidebar.js';
import { DockNav } from './components/Dock.js';
import { TabBarNav } from './components/TabBar.js';
import { CommandPaletteModal } from './components/CommandPalette.js';
import { ContextMenu } from './components/ContextWindow.js';
import { SettingsModal } from './components/SettingsModal.js';

// Import Tool Page Modules
import { DashboardPage } from './pages/Dashboard.js';
import { TextTools } from './pages/tools/textTools.js';
import { EncoderTools } from './pages/tools/encoderTools.js';
import { GeneratorTools } from './pages/tools/generatorTools.js';
import { WebDesignTools } from './pages/tools/webdesignTools.js';
import { WebDevTools } from './pages/tools/webdevTools.js';
import { TimeTools } from './pages/tools/timeTools.js';
import { CalculatorTools } from './pages/tools/calculatorTools.js';
import { ProductivityTools } from './pages/tools/productivityTools.js';
import { GuideTools } from './pages/tools/guideTools.js';
import { ImageTools } from './pages/tools/imageTools.js';

export class App {
  constructor() {
    this.settings = StorageManager.getSettings();
    this.theme = this.settings.theme;
    this.activeToolId = 'dashboard';
    
    this.initDOM();
    this.initComponents();
    this.applySettings();
    
    // Open initial default tool
    this.openTool('dashboard', 'Dashboard');
  }

  initDOM() {
    this.root = document.getElementById('root');
    this.root.innerHTML = `
      <div id="app">
        <header id="topbar-nav"></header>
        <div class="app-body">
          <aside id="sidebar-nav"></aside>
          <main id="workspace-container">
            <nav id="tabbar-container"></nav>
            <div id="tool-stage"></div>
          </main>
        </div>
        <div id="dock-container"></div>
        <button id="zen-restore-btn" class="btn btn-primary" title="Exit Zen Focus Mode">
          Exit Zen Mode
        </button>
      </div>
    `;

    document.getElementById('zen-restore-btn').addEventListener('click', () => {
      this.toggleZenMode();
    });
  }

  initComponents() {
    this.commandPalette = new CommandPaletteModal(this);
    this.settingsModal = new SettingsModal(this);
    this.contextMenu = new ContextMenu(this);
    this.tabBar = new TabBarNav(this);
    this.navBar = new NavigationBar(this);
    this.sidebar = new SidebarNav(this);
    this.dock = new DockNav(this);
  }

  applySettings() {
    document.body.setAttribute('data-theme', this.theme);
  }

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', this.theme);
    this.settings.theme = this.theme;
    StorageManager.saveSettings(this.settings);
    this.navBar.updateThemeIcon(this.theme);
    Toast.info(`Theme switched to ${this.theme} mode`);
  }

  setAccentColor(id, hslValue) {
    this.settings.accentColor = id;
    StorageManager.saveSettings(this.settings);
    const [h, s, l] = hslValue.split(', ');
    document.documentElement.style.setProperty('--accent-hue', h);
    document.documentElement.style.setProperty('--accent-sat', s);
    document.documentElement.style.setProperty('--accent-light', l);
  }

  toggleZenMode() {
    document.body.classList.toggle('zen-mode');
    const isZen = document.body.classList.contains('zen-mode');
    Toast.info(isZen ? 'Entered Zen Focus Mode (Esc or button to restore)' : 'Exited Zen Focus Mode');
  }

  exportWorkspace() {
    StorageManager.exportWorkspace();
    Toast.success('Exporting workspace backup...');
  }

  openTool(toolId, toolName) {
    this.activeToolId = toolId;
    AnalyticsManager.trackToolUsage(toolId, toolName || toolId);
    
    this.tabBar.openTab(toolId, toolName || toolId);
    this.sidebar.updateActive(toolId);
    this.dock.updateActive(toolId);
    this.renderActiveWorkspace();
  }

  switchTab(toolId) {
    this.activeToolId = toolId;
    this.sidebar.updateActive(toolId);
    this.dock.updateActive(toolId);
    this.renderActiveWorkspace();
  }

  renderActiveWorkspace() {
    const stage = document.getElementById('tool-stage');
    stage.innerHTML = '';

    if (this.tabBar.splitView && this.tabBar.splitTabId) {
      const splitContainer = document.createElement('div');
      splitContainer.className = 'split-view';

      const leftPane = document.createElement('div');
      leftPane.className = 'tool-pane';
      leftPane.appendChild(this.getToolElement(this.tabBar.activeTabId));

      const rightPane = document.createElement('div');
      rightPane.className = 'tool-pane';
      rightPane.appendChild(this.getToolElement(this.tabBar.splitTabId));

      splitContainer.appendChild(leftPane);
      splitContainer.appendChild(rightPane);
      stage.appendChild(splitContainer);
    } else {
      const pane = document.createElement('div');
      pane.className = 'tool-pane';
      pane.appendChild(this.getToolElement(this.activeToolId));
      stage.appendChild(pane);
    }
  }

  getToolElement(toolId) {
    switch (toolId) {
      case 'dashboard':
        return new DashboardPage(this).render();

      // Text & Code
      case 'json-formatter':
        return TextTools.renderJSONFormatter();
      case 'json-diff':
        return TextTools.renderJSONDiff();
      case 'xml-formatter':
        return TextTools.renderXMLFormatter();
      case 'yaml-formatter':
        return TextTools.renderYAMLFormatter();
      case 'html-css-js-formatter':
        return TextTools.renderHTMLBeautifier();
      case 'markdown-editor':
        return TextTools.renderMarkdownEditor();
      case 'rich-notes':
        return TextTools.renderRichNotes();
      case 'code-snippets':
        return TextTools.renderSnippetManager();

      // Encoders & Converters
      case 'base64-tool':
        return EncoderTools.renderBase64();
      case 'url-encoder':
        return EncoderTools.renderURLEncoder();
      case 'jwt-inspector':
        return EncoderTools.renderJWTInspector();
      case 'html-entity-tool':
        return EncoderTools.renderHTMLEntity();
      case 'unicode-converter':
        return EncoderTools.renderUnicodeConverter();
      case 'binary-hex-converter':
        return EncoderTools.renderBinaryHexConverter();
      case 'morse-converter':
        return EncoderTools.renderMorseCode();

      // Generators
      case 'uuid-generator':
        return GeneratorTools.renderUUIDPassword();
      case 'lorem-generator':
        return GeneratorTools.renderLoremGenerator();
      case 'fake-user-generator':
        return GeneratorTools.renderFakeUserGenerator();
      case 'qr-barcode-generator':
        return GeneratorTools.renderQRBarcodeGenerator();
      case 'hash-generator':
        return GeneratorTools.renderHashSlug();

      // Web Design
      case 'color-gradient-picker':
        return WebDesignTools.renderColorGradient();
      case 'glassmorphism-gen':
        return WebDesignTools.renderGlassmorphism();
      case 'css-shadow-radius':
        return WebDesignTools.renderShadowBorder();
      case 'svg-blob-wave':
        return WebDesignTools.renderSVGBlobWave();
      case 'flex-grid-playground':
        return WebDesignTools.renderFlexGrid();
      case 'responsive-breakpoint':
        return WebDesignTools.renderResponsiveSimulator();

      // Web Development
      case 'regex-tester':
        return WebDevTools.renderRegexTester();
      case 'http-status-mime':
        return WebDevTools.renderHTTPStatusMime();
      case 'rest-api-tester':
        return WebDevTools.renderRESTTester();
      case 'storage-viewer':
        return WebDevTools.renderStorageExplorer();

      // Time & Dates
      case 'unix-timestamp':
        return TimeTools.renderUnixTimestamp();
      case 'cron-expression':
        return TimeTools.renderCronGenerator();
      case 'pomodoro-timer':
        return TimeTools.renderPomodoro();

      // Image Tools
      case 'image-resizer':
        return ImageTools.renderImageResizer();
      case 'svg-viewer':
        return ImageTools.renderSVGViewer();
      case 'favicon-generator':
        return ImageTools.renderFaviconGenerator();

      // Calculators
      case 'unit-converter':
        return CalculatorTools.renderUnitConverter();
      case 'scientific-calculator':
        return CalculatorTools.renderScientificCalc();

      // Productivity
      case 'sticky-notes':
        return ProductivityTools.renderStickyNotes();
      case 'todo-kanban':
        return ProductivityTools.renderKanban();
      case 'bookmark-clipboard':
        return ProductivityTools.renderBookmarkClipboard();

      // Guides
      case 'developer-cheatsheets':
        return GuideTools.renderCheatSheets();

      default:
        return new DashboardPage(this).render();
    }
  }

  triggerFormatActive() {
    Toast.info('Active editor formatted');
  }
}
