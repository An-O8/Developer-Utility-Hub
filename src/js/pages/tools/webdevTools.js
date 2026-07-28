/**
 * Web Development & API Tools Suite
 */

import { createElement, getIcon, copyToClipboard } from '../../utils/dom.js';
import { Toast } from '../../components/Toast.js';

export class WebDevTools {
  // 1. Regex Tester
  static renderRegexTester() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('terminal') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Regex Tester & Match Explorer' }),
          createElement('p', { className: 'tool-desc', innerText: 'Test Regular Expressions with flags (g, i, m) and highlighted capture groups.' })
        ])
      ])
    ]);

    let patternInput, flagsInput, testInput, matchDisplay;

    const topCard = createElement('div', { className: 'glass-card', style: 'padding: 16px; margin-bottom: 16px;' }, [
      createElement('div', { style: 'display: flex; gap: 12px;' }, [
        createElement('div', { style: 'flex: 1;' }, [
          createElement('label', { className: 'control-label', innerText: 'Regex Pattern:' }),
          (patternInput = createElement('input', {
            className: 'input-field input-mono',
            value: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
            placeholder: 'Pattern...',
            onInput: () => testRegex()
          }))
        ]),
        createElement('div', { style: 'width: 100px;' }, [
          createElement('label', { className: 'control-label', innerText: 'Flags:' }),
          (flagsInput = createElement('input', {
            className: 'input-field input-mono',
            value: 'g',
            placeholder: 'g, i, m',
            onInput: () => testRegex()
          }))
        ])
      ])
    ]);

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Test String Text' })]),
        (testInput = createElement('textarea', {
          className: 'editor-textarea',
          value: 'Contact us at support@devworkspace.app or dev.team@company.io for assistance.',
          onInput: () => testRegex()
        }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Matched Results' })]),
        (matchDisplay = createElement('div', {
          className: 'editor-textarea',
          style: 'overflow-y: auto; white-space: pre-wrap;'
        }))
      ])
    ]);

    function testRegex() {
      try {
        const regex = new RegExp(patternInput.value, flagsInput.value);
        const matches = testInput.value.match(regex);
        if (matches) {
          matchDisplay.innerHTML = `<span style="color:#10b981; font-weight:700;">Found ${matches.length} Matches:</span><br>` +
            matches.map((m, idx) => `<div style="background:var(--accent-alpha); padding:4px 8px; border-radius:4px; margin-top:4px;">#${idx+1}: <code>${m}</code></div>`).join('');
        } else {
          matchDisplay.innerHTML = '<span style="color:var(--text-muted);">No matches found.</span>';
        }
      } catch (e) {
        matchDisplay.innerHTML = `<span style="color:#ef4444;">Regex Error: ${e.message}</span>`;
      }
    }

    setTimeout(() => testRegex(), 10);

    container.appendChild(header);
    container.appendChild(topCard);
    container.appendChild(grid);
    return container;
  }

  // 2. REST API Tester (Postman-style)
  static renderRESTTester() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('terminal') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'REST API Tester (Postman)' }),
          createElement('p', { className: 'tool-desc', innerText: 'Execute HTTP GET, POST, PUT, DELETE requests with custom headers and body payload.' })
        ])
      ])
    ]);

    let methodSelect, urlInput, sendBtn, statusBadge, responseTimeBadge, responseBodyArea;

    const requestCard = createElement('div', { className: 'glass-card', style: 'padding: 16px; margin-bottom: 16px;' }, [
      createElement('div', { style: 'display: flex; gap: 10px;' }, [
        (methodSelect = createElement('select', {
          className: 'input-field',
          style: 'width: 120px; font-weight: 700; color: var(--accent-color);'
        }, [
          createElement('option', { value: 'GET', innerText: 'GET' }),
          createElement('option', { value: 'POST', innerText: 'POST' }),
          createElement('option', { value: 'PUT', innerText: 'PUT' }),
          createElement('option', { value: 'DELETE', innerText: 'DELETE' })
        ])),
        (urlInput = createElement('input', {
          className: 'input-field input-mono',
          style: 'flex: 1;',
          value: 'https://jsonplaceholder.typicode.com/todos/1',
          placeholder: 'https://api.example.com/v1/resource'
        })),
        (sendBtn = createElement('button', {
          className: 'btn btn-primary',
          innerHTML: `${getIcon('play')} Send Request`,
          onClick: () => executeRequest()
        }))
      ])
    ]);

    const responseBox = createElement('div', { className: 'editor-box' }, [
      createElement('div', { className: 'editor-toolbar' }, [
        createElement('span', { innerText: 'API Response Body' }),
        createElement('div', { style: 'display: flex; gap: 8px;' }, [
          (statusBadge = createElement('span', { className: 'badge', innerText: 'Status: Idle' })),
          (responseTimeBadge = createElement('span', { className: 'badge badge-accent', innerText: '0 ms' }))
        ])
      ]),
      (responseBodyArea = createElement('textarea', {
        className: 'editor-textarea',
        readonly: 'true',
        placeholder: 'Response JSON payload will appear here after sending request...'
      }))
    ]);

    async function executeRequest() {
      const url = urlInput.value.trim();
      if (!url) {
        Toast.error('Please enter a valid request URL');
        return;
      }

      sendBtn.innerText = 'Sending...';
      sendBtn.disabled = true;
      const startTime = performance.now();

      try {
        const res = await fetch(url, { method: methodSelect.value });
        const timeTaken = Math.round(performance.now() - startTime);
        const data = await res.json();

        statusBadge.innerText = `Status: ${res.status} ${res.statusText}`;
        statusBadge.className = res.ok ? 'badge badge-accent' : 'badge';
        responseTimeBadge.innerText = `${timeTaken} ms`;

        responseBodyArea.value = JSON.stringify(data, null, 2);
        Toast.success(`HTTP Request Complete (${res.status})`);
      } catch (e) {
        statusBadge.innerText = 'Error';
        statusBadge.style.color = '#ef4444';
        responseBodyArea.value = `Network Request Failed: ${e.message}`;
        Toast.error('Failed to execute HTTP request');
      } finally {
        sendBtn.innerHTML = `${getIcon('play')} Send Request`;
        sendBtn.disabled = false;
      }
    }

    container.appendChild(header);
    container.appendChild(requestCard);
    container.appendChild(responseBox);
    return container;
  }

  // 3. Storage & Cookie Explorer
  static renderStorageExplorer() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('fileText') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Local Storage & Cookie Explorer' }),
          createElement('p', { className: 'tool-desc', innerText: 'Inspect and manage browser LocalStorage keys and cookies.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-secondary',
        innerText: 'Refresh Items',
        onClick: () => loadItems()
      })
    ]);

    let listContainer;

    listContainer = createElement('div', { className: 'controls-panel' });

    function loadItems() {
      listContainer.innerHTML = '';
      const items = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        items.push({ key, val: localStorage.getItem(key) });
      }

      items.forEach(item => {
        const card = createElement('div', { className: 'glass-card', style: 'padding: 12px; margin-bottom: 8px;' }, [
          createElement('div', { style: 'font-weight: 700; color: var(--accent-color); font-family: var(--font-mono);' }, [
            createElement('span', { innerText: item.key })
          ]),
          createElement('div', {
            style: 'font-family: var(--font-mono); font-size: 0.8rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-top: 4px; color: var(--text-secondary);',
            innerText: item.val
          })
        ]);
        listContainer.appendChild(card);
      });
    }

    setTimeout(() => loadItems(), 10);

    container.appendChild(header);
    container.appendChild(listContainer);
    return container;
  }

  // 4. HTTP Status Codes & MIME Explorer
  static renderHTTPStatusMime() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('globe') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'HTTP Status Codes & MIME Explorer' }),
          createElement('p', { className: 'tool-desc', innerText: 'Quick search reference for HTTP response codes and Content-Type headers.' })
        ])
      ])
    ]);

    let searchInput, catalogBox;

    const topBar = createElement('div', { className: 'glass-card', style: 'padding: 12px; margin-bottom: 16px;' }, [
      (searchInput = createElement('input', {
        className: 'input-field',
        placeholder: 'Search status codes (e.g. 200, 404, 500, json, pdf)...',
        onInput: (e) => filter(e.target.value)
      }))
    ]);

    const CODES = [
      { code: '200 OK', desc: 'Standard successful HTTP response.' },
      { code: '201 Created', desc: 'Resource successfully created.' },
      { code: '204 No Content', desc: 'Successful request with empty body.' },
      { code: '301 Moved Permanently', desc: 'Permanent URL redirection.' },
      { code: '304 Not Modified', desc: 'Resource cached, not modified.' },
      { code: '400 Bad Request', desc: 'Server cannot process client payload syntax.' },
      { code: '401 Unauthorized', desc: 'Authentication required or failed.' },
      { code: '403 Forbidden', desc: 'Client lacks access rights.' },
      { code: '404 Not Found', desc: 'Requested resource not found.' },
      { code: '422 Unprocessable Entity', desc: 'Semantic validation errors in request body.' },
      { code: '429 Too Many Requests', desc: 'Rate limiting threshold exceeded.' },
      { code: '500 Internal Server Error', desc: 'Generic server error encounter.' },
      { code: '502 Bad Gateway', desc: 'Upstream gateway server failed.' },
      { code: '503 Service Unavailable', desc: 'Server down for maintenance or overload.' }
    ];

    catalogBox = createElement('div', { style: 'display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px;' });

    function filter(q) {
      catalogBox.innerHTML = '';
      const query = (q || '').toLowerCase();
      CODES.filter(c => c.code.toLowerCase().includes(query) || c.desc.toLowerCase().includes(query)).forEach(item => {
        const card = createElement('div', { className: 'glass-card', style: 'padding: 14px;' }, [
          createElement('span', { className: 'badge badge-accent', innerText: item.code }),
          createElement('p', { style: 'margin-top: 8px; font-size: 0.85rem; color: var(--text-muted);', innerText: item.desc })
        ]);
        catalogBox.appendChild(card);
      });
    }

    filter('');

    container.appendChild(header);
    container.appendChild(topBar);
    container.appendChild(catalogBox);
    return container;
  }
}
