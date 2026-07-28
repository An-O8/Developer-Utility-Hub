/**
 * Encoders, Decoders & Converters Suite
 */

import { createElement, getIcon, copyToClipboard } from '../../utils/dom.js';
import { FormatterUtils } from '../../utils/formatter.js';
import { Toast } from '../../components/Toast.js';

export class EncoderTools {
  // 1. Base64 Tool
  static renderBase64() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('lock') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Base64 Encoder & Decoder' }),
          createElement('p', { className: 'tool-desc', innerText: 'Encode UTF-8 text strings to Base64 or decode Base64 data.' })
        ])
      ]),
      createElement('div', { className: 'tool-actions' }, [
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Encode to Base64',
          onClick: () => {
            try {
              outputArea.value = btoa(inputArea.value);
              Toast.success('Base64 Encoded!');
            } catch (e) {
              Toast.error('Encoding error');
            }
          }
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerText: 'Decode from Base64',
          onClick: () => {
            try {
              outputArea.value = atob(inputArea.value);
              Toast.success('Base64 Decoded!');
            } catch (e) {
              Toast.error('Invalid Base64 string');
            }
          }
        })
      ])
    ]);

    let inputArea, outputArea;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Input Text' })]),
        (inputArea = createElement('textarea', { className: 'editor-textarea', placeholder: 'Enter text or Base64 string...' }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Result Output' })]),
        (outputArea = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ])
    ]);

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 2. JWT Inspector
  static renderJWTInspector() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('shield') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'JWT Decoder & Inspector' }),
          createElement('p', { className: 'tool-desc', innerText: 'Decode JSON Web Tokens and inspect Header, Payload claims, and Expiration date.' })
        ])
      ])
    ]);

    let jwtInput, headerBox, payloadBox, statusBadge;

    const topCard = createElement('div', { className: 'glass-card', style: 'padding: 16px; margin-bottom: 16px;' }, [
      createElement('label', { className: 'control-label', innerText: 'Encoded JWT Token String:' }),
      (jwtInput = createElement('textarea', {
        className: 'input-field input-mono',
        style: 'height: 90px; margin-top: 6px;',
        placeholder: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
        onInput: () => parseToken()
      }))
    ]);

    const resultGrid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [
          createElement('span', { innerText: 'Decoded Header' })
        ]),
        (headerBox = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [
          createElement('span', { innerText: 'Decoded Payload Claims' })
        ]),
        (payloadBox = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ])
    ]);

    function parseToken() {
      const val = jwtInput.value.trim();
      if (!val) return;
      const decoded = FormatterUtils.decodeJWT(val);
      if (decoded.success) {
        headerBox.value = JSON.stringify(decoded.header, null, 2);
        payloadBox.value = JSON.stringify(decoded.payload, null, 2);
        Toast.success('JWT Decoded Successfully!');
      } else {
        headerBox.value = `ERR: ${decoded.error}`;
        payloadBox.value = '';
      }
    }

    container.appendChild(header);
    container.appendChild(topCard);
    container.appendChild(resultGrid);
    return container;
  }

  // 3. Morse Code Converter
  static renderMorseCode() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('clock') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Morse Code Converter & Audio Player' }),
          createElement('p', { className: 'tool-desc', innerText: 'Convert text to Morse code and play sound beeps via Web Audio API.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('play')} Play Audio Beeps`,
        onClick: () => {
          if (outputArea.value) {
            FormatterUtils.playMorseAudio(outputArea.value);
            Toast.info('Playing Morse audio beeps...');
          }
        }
      })
    ]);

    let inputArea, outputArea;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Text Input' })]),
        (inputArea = createElement('textarea', {
          className: 'editor-textarea',
          placeholder: 'Type plain text here (e.g. SOS)...',
          onInput: () => {
            outputArea.value = FormatterUtils.textToMorse(inputArea.value);
          }
        }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Morse Output' })]),
        (outputArea = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ])
    ]);

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 4. URL Encoder & Decoder
  static renderURLEncoder() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('globe') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'URL Encoder & Decoder' }),
          createElement('p', { className: 'tool-desc', innerText: 'Encode unsafe URL characters or decode percent-encoded query strings.' })
        ])
      ]),
      createElement('div', { className: 'tool-actions' }, [
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Encode URL',
          onClick: () => {
            try {
              outputArea.value = encodeURIComponent(inputArea.value);
              Toast.success('URL Encoded!');
            } catch (e) {
              Toast.error('Encoding error');
            }
          }
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerText: 'Decode URL',
          onClick: () => {
            try {
              outputArea.value = decodeURIComponent(inputArea.value);
              Toast.success('URL Decoded!');
            } catch (e) {
              Toast.error('Decoding error');
            }
          }
        })
      ])
    ]);

    let inputArea, outputArea;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Input Query or URL' })]),
        (inputArea = createElement('textarea', { className: 'editor-textarea', placeholder: 'https://example.com/search?q=hello world & category=dev' }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Encoded/Decoded Output' })]),
        (outputArea = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ])
    ]);

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 5. HTML Entity Encoder
  static renderHTMLEntity() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('code') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'HTML Entity Encoder & Decoder' }),
          createElement('p', { className: 'tool-desc', innerText: 'Escape HTML entities (&lt;, &gt;, &amp;, &quot;) for web safety.' })
        ])
      ]),
      createElement('div', { className: 'tool-actions' }, [
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Encode Entities',
          onClick: () => {
            const div = document.createElement('div');
            div.innerText = inputArea.value;
            outputArea.value = div.innerHTML;
            Toast.success('HTML Entities Encoded!');
          }
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerText: 'Decode Entities',
          onClick: () => {
            const div = document.createElement('div');
            div.innerHTML = inputArea.value;
            outputArea.value = div.innerText;
            Toast.success('HTML Entities Decoded!');
          }
        })
      ])
    ]);

    let inputArea, outputArea;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Input Text' })]),
        (inputArea = createElement('textarea', { className: 'editor-textarea', placeholder: '<script>alert("XSS")</script>' }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Entity Output' })]),
        (outputArea = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ])
    ]);

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 6. Unicode & ASCII Converter
  static renderUnicodeConverter() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('terminal') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Unicode & ASCII Converter' }),
          createElement('p', { className: 'tool-desc', innerText: 'Convert characters to Unicode escape sequences (\\uXXXX) and ASCII character codes.' })
        ])
      ]),
      createElement('div', { className: 'tool-actions' }, [
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Text to Unicode',
          onClick: () => {
            outputArea.value = inputArea.value.split('').map(c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')).join('');
            Toast.success('Converted to Unicode!');
          }
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerText: 'Unicode to Text',
          onClick: () => {
            try {
              outputArea.value = inputArea.value.replace(/\\u([0-9a-fA-F]{4})/g, (_, code) => String.fromCharCode(parseInt(code, 16)));
              Toast.success('Unicode Decoded!');
            } catch (e) {
              Toast.error('Invalid Unicode sequence');
            }
          }
        })
      ])
    ]);

    let inputArea, outputArea;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Input String' })]),
        (inputArea = createElement('textarea', { className: 'editor-textarea', placeholder: 'Hello DevWorkspace 🔥' }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Result' })]),
        (outputArea = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
      ])
    ]);

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 7. Binary & Hex Converter
  static renderBinaryHexConverter() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('calculator') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Binary, Hex & Decimal Converter' }),
          createElement('p', { className: 'tool-desc', innerText: 'Real-time conversion between Decimal, Binary, Hexadecimal, and ASCII text.' })
        ])
      ])
    ]);

    let decInput, binInput, hexInput, textInput;

    const panel = createElement('div', { className: 'controls-panel' }, [
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Decimal Number:' }),
        (decInput = createElement('input', {
          className: 'input-field input-mono',
          value: '255',
          onInput: (e) => updateFromDec(e.target.value)
        }))
      ]),
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Binary String:' }),
        (binInput = createElement('input', {
          className: 'input-field input-mono',
          value: '11111111',
          onInput: (e) => updateFromBin(e.target.value)
        }))
      ]),
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Hexadecimal:' }),
        (hexInput = createElement('input', {
          className: 'input-field input-mono',
          value: 'FF',
          onInput: (e) => updateFromHex(e.target.value)
        }))
      ])
    ]);

    function updateFromDec(val) {
      const num = parseInt(val, 10);
      if (isNaN(num)) return;
      binInput.value = num.toString(2);
      hexInput.value = num.toString(16).toUpperCase();
    }

    function updateFromBin(val) {
      const num = parseInt(val, 2);
      if (isNaN(num)) return;
      decInput.value = num.toString(10);
      hexInput.value = num.toString(16).toUpperCase();
    }

    function updateFromHex(val) {
      const num = parseInt(val, 16);
      if (isNaN(num)) return;
      decInput.value = num.toString(10);
      binInput.value = num.toString(2);
    }

    container.appendChild(header);
    container.appendChild(panel);
    return container;
  }
}
