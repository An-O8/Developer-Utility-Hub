/**
 * Developer Cheat Sheets Suite
 */

import { createElement, getIcon, copyToClipboard } from '../../utils/dom.js';
import { Toast } from '../../components/Toast.js';

export class GuideTools {
  static renderCheatSheets() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('bookOpen') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Developer Cheat Sheets' }),
          createElement('p', { className: 'tool-desc', innerText: 'Quick command reference for Git, Linux Bash, HTTP Methods, and JavaScript.' })
        ])
      ])
    ]);

    const grid = createElement('div', { className: 'cheatsheet-grid' });

    const sheets = [
      {
        title: 'Git Commands',
        items: [
          { label: 'Undo last commit (keep changes)', code: 'git reset --soft HEAD~1' },
          { label: 'Stash working directory changes', code: 'git stash save "wip"' },
          { label: 'Interactive rebase onto main', code: 'git rebase -i main' }
        ]
      },
      {
        title: 'Linux / Bash Commands',
        items: [
          { label: 'Check listening ports and PIDs', code: 'sudo lsof -i -P -n | grep LISTEN' },
          { label: 'Find files larger than 100MB', code: 'find . -type f -size +100M' },
          { label: 'Follow log file in real-time', code: 'tail -f /var/log/syslog' }
        ]
      },
      {
        title: 'JavaScript Array & ES Methods',
        items: [
          { label: 'Remove duplicate array items', code: 'const unique = [...new Set(arr)];' },
          { label: 'Flatten nested arrays', code: 'const flat = arr.flat(Infinity);' },
          { label: 'Group array elements by key', code: 'Object.groupBy(items, item => item.type)' }
        ]
      }
    ];

    sheets.forEach(sheet => {
      const card = createElement('div', { className: 'cheat-card' }, [
        createElement('h3', { innerText: sheet.title, style: 'font-weight: 700; margin-bottom: 12px; font-size: 1rem;' }),
        createElement('div', { style: 'display: flex; flex-direction: column; gap: 10px;' },
          sheet.items.map(item => createElement('div', {}, [
            createElement('div', { innerText: item.label, style: 'font-size: 0.82rem; color: var(--text-muted);' }),
            createElement('div', {
              className: 'cheat-code',
              onClick: () => copyToClipboard(item.code, () => Toast.success('Command copied!'))
            }, [
              createElement('span', { innerText: item.code }),
              createElement('span', { innerHTML: getIcon('copy') })
            ])
          ]))
        )
      ]);
      grid.appendChild(card);
    });

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }
}
