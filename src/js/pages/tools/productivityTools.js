/**
 * Productivity Suite: Sticky Notes, Todo Manager & Kanban Board
 */

import { createElement, getIcon, copyToClipboard } from '../../utils/dom.js';
import { StorageManager } from '../../utils/storage.js';
import { Toast } from '../../components/Toast.js';

export class ProductivityTools {
  // 1. Kanban Board
  static renderKanban() {
    const container = createElement('div', { className: 'tool-container' });

    let kanbanData = StorageManager.getItem('devworkspace_kanban', {
      todo: [{ id: '1', title: 'Design DB Schema' }, { id: '2', title: 'Write API endpoints' }],
      inProgress: [{ id: '3', title: 'Setup Glass UI tokens' }],
      done: [{ id: '4', title: 'Init Vanilla JS workspace' }]
    });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('checkSquare') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Kanban Task Board' }),
          createElement('p', { className: 'tool-desc', innerText: 'Organize project tasks in Backlog, In Progress, and Done columns.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('plus')} Add Task`,
        onClick: () => {
          const title = prompt('Enter Task Title:');
          if (title) {
            kanbanData.todo.push({ id: Date.now().toString(), title });
            saveAndRender();
            Toast.success('Task added to Backlog!');
          }
        }
      })
    ]);

    const board = createElement('div', { className: 'kanban-board' });

    function saveAndRender() {
      StorageManager.setItem('devworkspace_kanban', kanbanData);
      renderBoard();
    }

    function renderBoard() {
      board.innerHTML = '';

      const cols = [
        { id: 'todo', name: '📋 Backlog / Todo', items: kanbanData.todo },
        { id: 'inProgress', name: '⚙️ In Progress', items: kanbanData.inProgress },
        { id: 'done', name: '✅ Completed', items: kanbanData.done }
      ];

      cols.forEach(col => {
        const colEl = createElement('div', { className: 'kanban-col' }, [
          createElement('div', { style: 'font-weight: 700; display: flex; justify-content: space-between;' }, [
            createElement('span', { innerText: col.name }),
            createElement('span', { className: 'badge', innerText: col.items.length.toString() })
          ]),
          createElement('div', { style: 'display: flex; flex-direction: column; gap: 8px;' }, 
            col.items.map(item => createElement('div', { className: 'kanban-card' }, [
              createElement('div', { innerText: item.title, style: 'font-size: 0.88rem; font-weight: 600;' }),
              createElement('div', { style: 'display: flex; justify-content: flex-end; margin-top: 8px; gap: 4px;' }, [
                col.id !== 'done' ? createElement('button', {
                  className: 'btn btn-secondary',
                  style: 'padding: 2px 6px; font-size: 0.7rem;',
                  innerText: 'Move Next ➔',
                  onClick: () => {
                    const idx = col.items.findIndex(i => i.id === item.id);
                    col.items.splice(idx, 1);
                    if (col.id === 'todo') kanbanData.inProgress.push(item);
                    else if (col.id === 'inProgress') kanbanData.done.push(item);
                    saveAndRender();
                  }
                }) : null,
                createElement('button', {
                  className: 'btn btn-secondary',
                  style: 'padding: 2px 6px; font-size: 0.7rem; color: #ef4444;',
                  innerHTML: getIcon('trash'),
                  onClick: () => {
                    const idx = col.items.findIndex(i => i.id === item.id);
                    col.items.splice(idx, 1);
                    saveAndRender();
                  }
                })
              ].filter(Boolean))
            ]))
          )
        ]);
        board.appendChild(colEl);
      });
    }

    renderBoard();

    container.appendChild(header);
    container.appendChild(board);
    return container;
  }

  // 2. Sticky Notes Canvas
  static renderStickyNotes() {
    const container = createElement('div', { className: 'tool-container' });

    let notes = StorageManager.getItem('devworkspace_sticky_notes', [
      { id: '1', text: 'Call API deploy script', color: '#6366f1' },
      { id: '2', text: 'Review PR #42', color: '#10b981' }
    ]);

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('fileText') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Sticky Canvas Notes' }),
          createElement('p', { className: 'tool-desc', innerText: 'Quick floating scratchpad notes with color tags.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('plus')} New Note`,
        onClick: () => {
          const text = prompt('Note Content:');
          if (text) {
            notes.push({ id: Date.now().toString(), text, color: '#6366f1' });
            StorageManager.setItem('devworkspace_sticky_notes', notes);
            renderNotes();
            Toast.success('Sticky note created!');
          }
        }
      })
    ]);

    const grid = createElement('div', {
      style: 'display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px;'
    });

    function renderNotes() {
      grid.innerHTML = '';
      notes.forEach(note => {
        const el = createElement('div', {
          className: 'glass-card',
          style: `padding: 16px; border-top: 4px solid ${note.color}; height: 160px; display: flex; flex-direction: column; justify-content: space-between;`
        }, [
          createElement('p', { innerText: note.text, style: 'font-size: 0.9rem; flex: 1;' }),
          createElement('div', { style: 'display: flex; justify-content: flex-end;' }, [
            createElement('button', {
              className: 'btn btn-secondary',
              style: 'padding: 2px 6px; font-size: 0.7rem; color: #ef4444;',
              innerHTML: getIcon('trash'),
              onClick: () => {
                notes = notes.filter(n => n.id !== note.id);
                StorageManager.setItem('devworkspace_sticky_notes', notes);
                renderNotes();
              }
            })
          ])
        ]);
        grid.appendChild(el);
      });
    }

    renderNotes();

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 3. Bookmark & Clipboard Manager
  static renderBookmarkClipboard() {
    const container = createElement('div', { className: 'tool-container' });

    let bookmarks = StorageManager.getItem('devworkspace_bookmarks', [
      { id: '1', title: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
      { id: '2', title: 'GitHub Workspace', url: 'https://github.com' }
    ]);

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('bookOpen') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Bookmark & Clipboard History' }),
          createElement('p', { className: 'tool-desc', innerText: 'Save quick web bookmarks and persistent developer clipboard snippets.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('plus')} Add Bookmark`,
        onClick: () => {
          const title = prompt('Bookmark Title:');
          const url = prompt('URL:');
          if (title && url) {
            bookmarks.push({ id: Date.now().toString(), title, url });
            StorageManager.setItem('devworkspace_bookmarks', bookmarks);
            renderBookmarks();
            Toast.success('Bookmark saved!');
          }
        }
      })
    ]);

    const grid = createElement('div', { style: 'display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px;' });

    function renderBookmarks() {
      grid.innerHTML = '';
      bookmarks.forEach(bm => {
        const card = createElement('div', { className: 'glass-card', style: 'padding: 14px; display: flex; justify-content: space-between; align-items: center;' }, [
          createElement('div', {}, [
            createElement('div', { style: 'font-weight: 700; color: var(--accent-color);', innerText: bm.title }),
            createElement('a', { href: bm.url, target: '_blank', style: 'font-size: 0.8rem; color: var(--text-muted); text-decoration: underline;', innerText: bm.url })
          ]),
          createElement('button', {
            className: 'btn btn-secondary',
            style: 'padding: 4px 8px; color: #ef4444;',
            innerHTML: getIcon('trash'),
            onClick: () => {
              bookmarks = bookmarks.filter(b => b.id !== bm.id);
              StorageManager.setItem('devworkspace_bookmarks', bookmarks);
              renderBookmarks();
            }
          })
        ]);
        grid.appendChild(card);
      });
    }

    renderBookmarks();

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }
}
