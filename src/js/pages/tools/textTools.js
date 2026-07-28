/**
 * Text & Code Tools Suite
 */

import { createElement, getIcon, copyToClipboard } from '../../utils/dom.js';
import { FormatterUtils } from '../../utils/formatter.js';
import { StorageManager } from '../../utils/storage.js';
import { Toast } from '../../components/Toast.js';

export class TextTools {
  // 1. JSON Formatter & Validator
  static renderJSONFormatter() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('code') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'JSON Formatter, Minifier & Validator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Parse, validate, prettify, or minify JSON data with error detection.' })
        ])
      ]),
      createElement('div', { className: 'tool-actions' }, [
        createElement('button', {
          className: 'btn btn-primary',
          innerHTML: `${getIcon('check')} Format & Validate`,
          onClick: () => formatAction()
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerText: 'Minify',
          onClick: () => minifyAction()
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerHTML: `${getIcon('copy')} Copy`,
          onClick: () => {
            copyToClipboard(outputArea.value, () => Toast.success('Copied formatted JSON!'));
          }
        })
      ])
    ]);

    let inputArea, outputArea, statusBadge;

    const editorGrid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [
          createElement('span', { innerText: 'Input JSON' }),
          (statusBadge = createElement('span', { className: 'badge', innerText: 'Ready' }))
        ]),
        (inputArea = createElement('textarea', {
          className: 'editor-textarea',
          placeholder: 'Paste raw JSON string here...\n{\n  "name": "DevWorkspace",\n  "status": "active"\n}',
          onInput: () => updateStats()
        }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [
          createElement('span', { innerText: 'Formatted Output' })
        ]),
        (outputArea = createElement('textarea', {
          className: 'editor-textarea',
          readonly: 'true',
          placeholder: 'Formatted result will appear here...'
        }))
      ])
    ]);

    function formatAction() {
      const val = inputArea.value.trim();
      if (!val) {
        Toast.info('Please enter JSON text');
        return;
      }
      const res = FormatterUtils.formatJSON(val);
      if (res.success) {
        outputArea.value = res.result;
        statusBadge.className = 'badge badge-accent';
        statusBadge.innerText = 'Valid JSON';
        Toast.success('JSON Formatted Successfully!');
      } else {
        outputArea.value = `ERR: ${res.error}`;
        statusBadge.className = 'badge';
        statusBadge.style.color = '#ef4444';
        statusBadge.innerText = 'Invalid JSON';
        Toast.error('JSON Syntax Error');
      }
    }

    function minifyAction() {
      const val = inputArea.value.trim();
      if (!val) return;
      const res = FormatterUtils.minifyJSON(val);
      if (res.success) {
        outputArea.value = res.result;
        Toast.success('JSON Minified!');
      } else {
        Toast.error('Invalid JSON');
      }
    }

    function updateStats() {}

    container.appendChild(header);
    container.appendChild(editorGrid);
    return container;
  }

  // 2. JSON Diff Visualizer
  static renderJSONDiff() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('columns') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'JSON Diff Visualizer' }),
          createElement('p', { className: 'tool-desc', innerText: 'Compare two JSON objects side-by-side to highlight additions and deletions.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('columns')} Compare JSONs`,
        onClick: () => compare()
      })
    ]);

    let inputArea1, inputArea2, diffResultDisplay;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [
          createElement('span', { innerText: 'Original JSON (Left)' })
        ]),
        (inputArea1 = createElement('textarea', {
          className: 'editor-textarea',
          placeholder: '{\n  "version": "1.0",\n  "feature": false\n}'
        }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [
          createElement('span', { innerText: 'Modified JSON (Right)' })
        ]),
        (inputArea2 = createElement('textarea', {
          className: 'editor-textarea',
          placeholder: '{\n  "version": "1.1",\n  "feature": true,\n  "newProp": "hello"\n}'
        }))
      ])
    ]);

    diffResultDisplay = createElement('div', {
      className: 'glass-card',
      style: 'padding: 16px; font-family: var(--font-mono); font-size: 0.85rem; max-height: 250px; overflow-y: auto; display: none;'
    });

    function compare() {
      const res = FormatterUtils.diffJSON(inputArea1.value, inputArea2.value);
      if (res.success) {
        diffResultDisplay.style.display = 'block';
        diffResultDisplay.innerHTML = '';
        res.diff.forEach(item => {
          const color = item.type === 'added' ? '#10b981' : item.type === 'removed' ? '#ef4444' : 'var(--text-secondary)';
          const prefix = item.type === 'added' ? '+ ' : item.type === 'removed' ? '- ' : '  ';
          const line = createElement('div', { style: `color: ${color}; white-space: pre-wrap;` }, [
            createElement('span', { innerText: `${item.lineNum.toString().padStart(3, ' ')} | ${prefix}${item.text}` })
          ]);
          diffResultDisplay.appendChild(line);
        });
        Toast.success('JSON Diff Calculated!');
      } else {
        Toast.error('Invalid JSON in input fields');
      }
    }

    container.appendChild(header);
    container.appendChild(grid);
    container.appendChild(diffResultDisplay);
    return container;
  }

  // 3. Markdown Editor & Preview
  static renderMarkdownEditor() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('fileText') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Markdown Editor & Live Preview' }),
          createElement('p', { className: 'tool-desc', innerText: 'Write GFM Markdown with instant HTML preview rendering.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-secondary',
        innerHTML: `${getIcon('copy')} Copy HTML`,
        onClick: () => {
          copyToClipboard(previewBox.innerHTML, () => Toast.success('Copied HTML preview!'));
        }
      })
    ]);

    let mdArea, previewBox;

    const editorGrid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [
          createElement('span', { innerText: 'Markdown Input' })
        ]),
        (mdArea = createElement('textarea', {
          className: 'editor-textarea',
          placeholder: '# Welcome to DevWorkspace\n\n**Features:**\n- Glassmorphic UI\n- 80+ Developer Tools\n- Offline Support\n\n`code snippet`',
          onInput: () => renderPreview()
        }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [
          createElement('span', { innerText: 'Live Preview' })
        ]),
        (previewBox = createElement('div', {
          className: 'editor-textarea',
          style: 'overflow-y: auto; font-family: var(--font-sans);'
        }))
      ])
    ]);

    function renderPreview() {
      const val = mdArea.value;
      // Simple custom markdown parser
      let html = val
        .replace(/^# (.*$)/gim, '<h1 style="font-size: 1.5rem; font-weight:700; margin-bottom: 8px;">$1</h1>')
        .replace(/^## (.*$)/gim, '<h2 style="font-size: 1.25rem; font-weight:600; margin-bottom: 6px;">$1</h2>')
        .replace(/^### (.*$)/gim, '<h3 style="font-size: 1.1rem; font-weight:600;">$1</h3>')
        .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
        .replace(/\*(.*)\*/gim, '<em>$1</em>')
        .replace(/`(.*)`/gim, '<code style="background: var(--bg-tertiary); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono);">$1</code>')
        .replace(/^\- (.*$)/gim, '<li style="margin-left: 20px;">$1</li>')
        .replace(/\n/gim, '<br>');
      previewBox.innerHTML = html;
    }

    // Initial render
    setTimeout(() => renderPreview(), 50);

    container.appendChild(header);
    container.appendChild(editorGrid);
    return container;
  }

  // 4. Code Snippet Manager
  static renderSnippetManager() {
    const container = createElement('div', { className: 'tool-container' });

    const snippets = StorageManager.getItem('devworkspace_snippets', [
      { id: '1', title: 'Fetch API Wrapper', lang: 'JavaScript', code: 'async function apiGet(url) {\n  const res = await fetch(url);\n  return res.json();\n}' },
      { id: '2', title: 'Glassmorphism CSS', lang: 'CSS', code: '.glass {\n  background: rgba(255, 255, 255, 0.1);\n  backdrop-filter: blur(10px);\n}' }
    ]);

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('terminal') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Code Snippet Manager' }),
          createElement('p', { className: 'tool-desc', innerText: 'Save, organize, and quickly copy code snippets.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('plus')} Add New Snippet`,
        onClick: () => addSnippet()
      })
    ]);

    const listContainer = createElement('div', {
      style: 'display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 16px;'
    });

    function renderList() {
      listContainer.innerHTML = '';
      snippets.forEach(item => {
        const card = createElement('div', { className: 'glass-card', style: 'padding: 16px;' }, [
          createElement('div', { style: 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;' }, [
            createElement('span', { innerText: item.title, style: 'font-weight: 700;' }),
            createElement('span', { className: 'badge badge-accent', innerText: item.lang })
          ]),
          createElement('pre', {
            className: 'input-mono',
            style: 'background: var(--bg-primary); padding: 10px; border-radius: var(--radius-sm); font-size: 0.8rem; overflow-x: auto; margin-bottom: 12px;',
            innerText: item.code
          }),
          createElement('div', { style: 'display: flex; gap: 8px;' }, [
            createElement('button', {
              className: 'btn btn-secondary',
              style: 'padding: 4px 10px; font-size: 0.75rem;',
              innerHTML: `${getIcon('copy')} Copy Code`,
              onClick: () => copyToClipboard(item.code, () => Toast.success('Snippet copied!'))
            }),
            createElement('button', {
              className: 'btn btn-secondary',
              style: 'padding: 4px 10px; font-size: 0.75rem; color: #ef4444;',
              innerHTML: `${getIcon('trash')} Delete`,
              onClick: () => {
                const idx = snippets.findIndex(s => s.id === item.id);
                if (idx > -1) snippets.splice(idx, 1);
                StorageManager.setItem('devworkspace_snippets', snippets);
                renderList();
                Toast.info('Snippet deleted');
              }
            })
          ])
        ]);
        listContainer.appendChild(card);
      });
    }

    function addSnippet() {
      const title = prompt('Snippet Title:');
      if (!title) return;
      const code = prompt('Paste Code:');
      if (!code) return;

      snippets.push({
        id: Date.now().toString(),
        title,
        lang: 'Code',
        code
      });
      StorageManager.setItem('devworkspace_snippets', snippets);
      renderList();
      Toast.success('Snippet added!');
    }

    renderList();

    container.appendChild(header);
    container.appendChild(listContainer);
    return container;
  }

  // 5. XML Formatter
  static renderXMLFormatter() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('code') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'XML Formatter & Prettifier' }),
          createElement('p', { className: 'tool-desc', innerText: 'Format, indent, and validate raw XML documents.' })
        ])
      ]),
      createElement('div', { className: 'tool-actions' }, [
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Format XML',
          onClick: () => {
            if (inputArea.value) {
              outputArea.value = FormatterUtils.formatXML(inputArea.value);
              Toast.success('XML Formatted!');
            }
          }
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerHTML: `${getIcon('copy')} Copy`,
          onClick: () => copyToClipboard(outputArea.value, () => Toast.success('XML Copied!'))
        })
      ])
    ]);

    let inputArea, outputArea;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Raw XML Input' })]),
        (inputArea = createElement('textarea', {
          className: 'editor-textarea',
          placeholder: '<note><to>User</to><from>DevWorkspace</from><heading>Reminder</heading><body>Glass UI Tools</body></note>'
        }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Formatted XML Output' })]),
        (outputArea = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ])
    ]);

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 6. YAML Formatter & Converter
  static renderYAMLFormatter() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('code') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'YAML / JSON Converter & Formatter' }),
          createElement('p', { className: 'tool-desc', innerText: 'Convert YAML syntax to JSON or format structured YAML configs.' })
        ])
      ]),
      createElement('div', { className: 'tool-actions' }, [
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'YAML to JSON',
          onClick: () => {
            try {
              const lines = inputArea.value.split('\n');
              const obj = {};
              lines.forEach(line => {
                const parts = line.split(':');
                if (parts.length >= 2) {
                  obj[parts[0].trim()] = parts.slice(1).join(':').trim();
                }
              });
              outputArea.value = JSON.stringify(obj, null, 2);
              Toast.success('Converted to JSON!');
            } catch (e) {
              Toast.error('Conversion failed');
            }
          }
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerHTML: `${getIcon('copy')} Copy Output`,
          onClick: () => copyToClipboard(outputArea.value, () => Toast.success('Copied Output!'))
        })
      ])
    ]);

    let inputArea, outputArea;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'YAML Input' })]),
        (inputArea = createElement('textarea', {
          className: 'editor-textarea',
          placeholder: 'name: DevWorkspace\nversion: 1.0.0\nenvironment: production\nport: 3000'
        }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Output Result' })]),
        (outputArea = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ])
    ]);

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 7. HTML/CSS/JS Beautifier
  static renderHTMLBeautifier() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('code') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'HTML, CSS & JS Code Beautifier' }),
          createElement('p', { className: 'tool-desc', innerText: 'Clean up and auto-indent unformatted web markup and scripts.' })
        ])
      ]),
      createElement('div', { className: 'tool-actions' }, [
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Beautify Code',
          onClick: () => {
            const val = inputArea.value;
            // Simple beautify regex for HTML/CSS
            let formatted = val
              .replace(/>\s*</g, '>\n<')
              .replace(/\{\s*/g, ' {\n  ')
              .replace(/;\s*/g, ';\n  ')
              .replace(/\}\s*/g, '\n}\n');
            outputArea.value = formatted.trim();
            Toast.success('Code Beautified!');
          }
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerHTML: `${getIcon('copy')} Copy`,
          onClick: () => copyToClipboard(outputArea.value, () => Toast.success('Code Copied!'))
        })
      ])
    ]);

    let inputArea, outputArea;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Raw Code' })]),
        (inputArea = createElement('textarea', {
          className: 'editor-textarea',
          placeholder: '<div><h1>Title</h1><p>Paragraph text</p></div>'
        }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Beautified Code' })]),
        (outputArea = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ])
    ]);

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 8. Rich Text Notes
  static renderRichNotes() {
    const container = createElement('div', { className: 'tool-container' });

    let savedNote = StorageManager.getItem('devworkspace_rich_note', '<h2>Productive Workspace Note</h2><p>Start writing notes with instant auto-save support...</p>');

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('fileText') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Rich Text Scratchpad' }),
          createElement('p', { className: 'tool-desc', innerText: 'Formatted rich text notepad with instant auto-persistence.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-secondary',
        innerHTML: `${getIcon('copy')} Copy Text`,
        onClick: () => copyToClipboard(editor.innerText, () => Toast.success('Note copied to clipboard!'))
      })
    ]);

    let editor;

    const toolbar = createElement('div', {
      className: 'glass-card',
      style: 'padding: 8px 12px; display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap;'
    }, [
      createElement('button', { className: 'btn btn-secondary', style: 'padding: 4px 10px; font-weight:700;', innerText: 'B', onClick: () => document.execCommand('bold') }),
      createElement('button', { className: 'btn btn-secondary', style: 'padding: 4px 10px; font-style:italic;', innerText: 'I', onClick: () => document.execCommand('italic') }),
      createElement('button', { className: 'btn btn-secondary', style: 'padding: 4px 10px; text-decoration:underline;', innerText: 'U', onClick: () => document.execCommand('underline') }),
      createElement('button', { className: 'btn btn-secondary', style: 'padding: 4px 10px;', innerText: 'H1', onClick: () => document.execCommand('formatBlock', false, '<h1>') }),
      createElement('button', { className: 'btn btn-secondary', style: 'padding: 4px 10px;', innerText: 'H2', onClick: () => document.execCommand('formatBlock', false, '<h2>') }),
      createElement('button', { className: 'btn btn-secondary', style: 'padding: 4px 10px;', innerText: '• Bullet List', onClick: () => document.execCommand('insertUnorderedList') })
    ]);

    const editorBox = createElement('div', { className: 'editor-box' }, [
      (editor = createElement('div', {
        className: 'editor-textarea',
        contenteditable: 'true',
        style: 'outline: none; padding: 16px; min-height: 280px;',
        innerHTML: savedNote,
        onInput: () => {
          StorageManager.setItem('devworkspace_rich_note', editor.innerHTML);
        }
      }))
    ]);

    container.appendChild(header);
    container.appendChild(toolbar);
    container.appendChild(editorBox);
    return container;
  }
}
