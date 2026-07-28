/**
 * Collapsible Sidebar Navigation Component
 */

import { createElement, getIcon } from '../utils/dom.js';

export const TOOL_CATEGORIES = [
  {
    id: 'overview',
    label: 'Overview',
    tools: [
      { id: 'dashboard', name: 'Dashboard Widgets', icon: 'dashboard' }
    ]
  },
  {
    id: 'text-code',
    label: 'Text & Code',
    tools: [
      { id: 'json-formatter', name: 'JSON Formatter & Validator', icon: 'code' },
      { id: 'json-diff', name: 'JSON Diff Visualizer', icon: 'columns' },
      { id: 'xml-formatter', name: 'XML Formatter', icon: 'code' },
      { id: 'yaml-formatter', name: 'YAML Formatter', icon: 'code' },
      { id: 'html-css-js-formatter', name: 'HTML/CSS/JS Beautifier', icon: 'code' },
      { id: 'markdown-editor', name: 'Markdown Editor & Preview', icon: 'fileText' },
      { id: 'rich-notes', name: 'Rich Text Notes', icon: 'fileText' },
      { id: 'code-snippets', name: 'Code Snippet Manager', icon: 'terminal' }
    ]
  },
  {
    id: 'encoders',
    label: 'Encoders & Converters',
    tools: [
      { id: 'base64-tool', name: 'Base64 Encoder/Decoder', icon: 'lock' },
      { id: 'url-encoder', name: 'URL Encoder/Decoder', icon: 'globe' },
      { id: 'jwt-inspector', name: 'JWT Decoder & Inspector', icon: 'shield' },
      { id: 'html-entity-tool', name: 'HTML Entity Encoder', icon: 'code' },
      { id: 'unicode-converter', name: 'Unicode & ASCII Converter', icon: 'terminal' },
      { id: 'binary-hex-converter', name: 'Binary & Hex Converter', icon: 'calculator' },
      { id: 'morse-converter', name: 'Morse Code Converter', icon: 'clock' }
    ]
  },
  {
    id: 'generators',
    label: 'Generators',
    tools: [
      { id: 'uuid-generator', name: 'UUID & Password Generator', icon: 'lock' },
      { id: 'lorem-generator', name: 'Lorem Ipsum Generator', icon: 'fileText' },
      { id: 'fake-user-generator', name: 'Fake User Data Generator', icon: 'globe' },
      { id: 'qr-barcode-generator', name: 'QR & Barcode Generator', icon: 'image' },
      { id: 'hash-generator', name: 'Hash & Slug Generator', icon: 'shield' }
    ]
  },
  {
    id: 'webdesign',
    label: 'Web Design',
    tools: [
      { id: 'color-gradient-picker', name: 'Color & Gradient Picker', icon: 'palette' },
      { id: 'glassmorphism-gen', name: 'Glassmorphism Generator', icon: 'palette' },
      { id: 'css-shadow-radius', name: 'Shadow & Border Radius', icon: 'palette' },
      { id: 'svg-blob-wave', name: 'SVG Blob & Wave Builder', icon: 'image' },
      { id: 'flex-grid-playground', name: 'Flexbox & CSS Grid Builder', icon: 'columns' },
      { id: 'responsive-breakpoint', name: 'Responsive Viewport Simulator', icon: 'maximize' }
    ]
  },
  {
    id: 'webdev',
    label: 'Web Development',
    tools: [
      { id: 'regex-tester', name: 'Regex Tester & Matcher', icon: 'terminal' },
      { id: 'http-status-mime', name: 'HTTP Status & MIME Explorer', icon: 'globe' },
      { id: 'rest-api-tester', name: 'REST API Tester (Postman)', icon: 'terminal' },
      { id: 'storage-viewer', name: 'Storage & Cookie Viewer', icon: 'fileText' }
    ]
  },
  {
    id: 'time',
    label: 'Time & Dates',
    tools: [
      { id: 'unix-timestamp', name: 'Unix Timestamp Converter', icon: 'clock' },
      { id: 'cron-expression', name: 'Cron Expression Generator', icon: 'clock' },
      { id: 'pomodoro-timer', name: 'Pomodoro & Countdown', icon: 'clock' }
    ]
  },
  {
    id: 'image',
    label: 'Image Tools',
    tools: [
      { id: 'image-resizer', name: 'Image Resizer & Compressor', icon: 'image' },
      { id: 'svg-viewer', name: 'SVG Viewer & Optimizer', icon: 'image' },
      { id: 'favicon-generator', name: 'Favicon Generator', icon: 'image' }
    ]
  },
  {
    id: 'calculators',
    label: 'Calculators',
    tools: [
      { id: 'unit-converter', name: 'Unit & Percentage Calculator', icon: 'calculator' },
      { id: 'scientific-calculator', name: 'Scientific Calculator', icon: 'calculator' }
    ]
  },
  {
    id: 'productivity',
    label: 'Productivity',
    tools: [
      { id: 'sticky-notes', name: 'Sticky Canvas Notes', icon: 'fileText' },
      { id: 'todo-kanban', name: 'Todo List & Kanban Board', icon: 'checkSquare' },
      { id: 'bookmark-clipboard', name: 'Bookmark & Clipboard History', icon: 'bookOpen' }
    ]
  },
  {
    id: 'guides',
    label: 'Developer Cheat Sheets',
    tools: [
      { id: 'developer-cheatsheets', name: 'Git, Linux, CSS, JS Cheat Sheets', icon: 'bookOpen' }
    ]
  }
];

export class SidebarNav {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('sidebar-nav');
    this.collapsed = false;
    this.render();
  }

  render() {
    this.el.innerHTML = '';

    const header = createElement('div', { className: 'sidebar-header' }, [
      createElement('span', { className: 'sidebar-title', innerText: 'WORKSPACE TOOLS' }),
      createElement('button', {
        className: 'btn-icon',
        title: 'Toggle Sidebar',
        innerHTML: getIcon('columns'),
        onClick: () => this.toggleCollapse()
      })
    ]);

    const content = createElement('div', { className: 'sidebar-content' });

    TOOL_CATEGORIES.forEach(cat => {
      const categoryDiv = createElement('div', { className: 'nav-category' }, [
        createElement('div', { className: 'nav-category-label', innerText: cat.label })
      ]);

      cat.tools.forEach(tool => {
        const item = createElement('a', {
          className: `nav-item ${this.app.activeToolId === tool.id ? 'active' : ''}`,
          onClick: (e) => {
            e.preventDefault();
            this.app.openTool(tool.id, tool.name);
          }
        }, [
          createElement('span', { className: 'nav-item-icon', innerHTML: getIcon(tool.icon) }),
          createElement('span', { className: 'nav-item-text', innerText: tool.name })
        ]);

        categoryDiv.appendChild(item);
      });

      content.appendChild(categoryDiv);
    });

    this.el.appendChild(header);
    this.el.appendChild(content);
  }

  toggleCollapse() {
    this.collapsed = !this.collapsed;
    this.el.classList.toggle('collapsed', this.collapsed);
  }

  updateActive(toolId) {
    const items = this.el.querySelectorAll('.nav-item');
    items.forEach(item => item.classList.remove('active'));
    // Render to keep active synced
    this.render();
  }
}
