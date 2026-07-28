/**
 * Generators Suite
 */

import { createElement, getIcon, copyToClipboard } from '../../utils/dom.js';
import { CryptoUtils } from '../../utils/crypto.js';
import { Toast } from '../../components/Toast.js';

export class GeneratorTools {
  // 1. UUID & Password Generator
  static renderUUIDPassword() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('lock') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'UUID v4 & Password Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Generate cryptographically secure UUIDs and passwords with entropy strength meters.' })
        ])
      ])
    ]);

    // UUID Section
    let uuidBox;
    const uuidCard = createElement('div', { className: 'glass-card', style: 'padding: 20px; margin-bottom: 20px;' }, [
      createElement('h3', { innerText: 'UUID v4 Generator', style: 'font-size: 1rem; font-weight: 700; margin-bottom: 12px;' }),
      createElement('div', { style: 'display: flex; gap: 10px;' }, [
        (uuidBox = createElement('input', {
          className: 'input-field input-mono',
          readonly: 'true',
          value: CryptoUtils.generateUUID()
        })),
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Regenerate',
          onClick: () => {
            uuidBox.value = CryptoUtils.generateUUID();
            Toast.success('New UUID Generated!');
          }
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerHTML: getIcon('copy'),
          onClick: () => copyToClipboard(uuidBox.value, () => Toast.success('UUID Copied!'))
        })
      ])
    ]);

    // Password Section
    let passBox, passLengthSlider, passLengthLabel, entropyBadge;
    let optUpper, optLower, optNumbers, optSymbols;

    const passCard = createElement('div', { className: 'glass-card', style: 'padding: 20px;' }, [
      createElement('div', { style: 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;' }, [
        createElement('h3', { innerText: 'Password Generator & Strength Meter', style: 'font-size: 1rem; font-weight: 700;' }),
        (entropyBadge = createElement('span', { className: 'badge badge-accent', innerText: 'Strength: Very Strong' }))
      ]),
      createElement('div', { style: 'display: flex; gap: 10px; margin-bottom: 16px;' }, [
        (passBox = createElement('input', {
          className: 'input-field input-mono',
          readonly: 'true',
          value: ''
        })),
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Generate',
          onClick: () => updatePassword()
        }),
        createElement('button', {
          className: 'btn btn-secondary',
          innerHTML: getIcon('copy'),
          onClick: () => copyToClipboard(passBox.value, () => Toast.success('Password Copied!'))
        })
      ]),
      createElement('div', { className: 'controls-panel' }, [
        createElement('div', { className: 'control-group' }, [
          createElement('div', { className: 'control-label' }, [
            createElement('span', { innerText: 'Password Length:' }),
            (passLengthLabel = createElement('span', { innerText: '16 chars' }))
          ]),
          (passLengthSlider = createElement('input', {
            type: 'range',
            min: '8',
            max: '64',
            value: '16',
            onChange: (e) => {
              passLengthLabel.innerText = `${e.target.value} chars`;
              updatePassword();
            }
          }))
        ]),
        createElement('div', { style: 'display: flex; gap: 16px; flex-wrap: wrap;' }, [
          createElement('label', { style: 'display: flex; gap: 6px; align-items: center; cursor: pointer;' }, [
            (optUpper = createElement('input', { type: 'checkbox', checked: true, onChange: () => updatePassword() })),
            createElement('span', { innerText: 'Uppercase (A-Z)' })
          ]),
          createElement('label', { style: 'display: flex; gap: 6px; align-items: center; cursor: pointer;' }, [
            (optLower = createElement('input', { type: 'checkbox', checked: true, onChange: () => updatePassword() })),
            createElement('span', { innerText: 'Lowercase (a-z)' })
          ]),
          createElement('label', { style: 'display: flex; gap: 6px; align-items: center; cursor: pointer;' }, [
            (optNumbers = createElement('input', { type: 'checkbox', checked: true, onChange: () => updatePassword() })),
            createElement('span', { innerText: 'Numbers (0-9)' })
          ]),
          createElement('label', { style: 'display: flex; gap: 6px; align-items: center; cursor: pointer;' }, [
            (optSymbols = createElement('input', { type: 'checkbox', checked: true, onChange: () => updatePassword() })),
            createElement('span', { innerText: 'Symbols (!@#$)' })
          ])
        ])
      ])
    ]);

    function updatePassword() {
      const pass = CryptoUtils.generatePassword(parseInt(passLengthSlider.value), {
        uppercase: optUpper.checked,
        lowercase: optLower.checked,
        numbers: optNumbers.checked,
        symbols: optSymbols.checked
      });
      passBox.value = pass;
      const meter = CryptoUtils.calculatePasswordEntropy(pass);
      entropyBadge.innerText = `${meter.score} (${meter.entropy} bits entropy)`;
      entropyBadge.style.color = meter.color;
    }

    setTimeout(() => updatePassword(), 10);

    container.appendChild(header);
    container.appendChild(uuidCard);
    container.appendChild(passCard);
    return container;
  }

  // 2. Fake User Data Generator
  static renderFakeUserGenerator() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('globe') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Fake User & Mock Data Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Generate realistic mock profiles for API testing and database seeding.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerText: 'Generate 5 Profiles',
        onClick: () => generateProfiles()
      })
    ]);

    let outputBox;

    const editorBox = createElement('div', { className: 'editor-box' }, [
      createElement('div', { className: 'editor-toolbar' }, [
        createElement('span', { innerText: 'Generated JSON Mock Profiles' }),
        createElement('button', {
          className: 'btn btn-secondary',
          style: 'padding: 2px 8px; font-size: 0.75rem;',
          innerText: 'Copy JSON',
          onClick: () => copyToClipboard(outputBox.value, () => Toast.success('Copied mock user JSON!'))
        })
      ]),
      (outputBox = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
    ]);

    function generateProfiles() {
      const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Sam', 'Chris', 'Pat', 'Casey'];
      const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis'];
      const domains = ['gmail.com', 'devworkspace.app', 'company.io', 'techcorp.org'];

      const profiles = [];
      for (let i = 0; i < 5; i++) {
        const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
        const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
        profiles.push({
          id: CryptoUtils.generateUUID(),
          name: `${fn} ${ln}`,
          email: `${fn.toLowerCase()}.${ln.toLowerCase()}@${domains[Math.floor(Math.random() * domains.length)]}`,
          role: i === 0 ? 'Admin' : 'Developer',
          avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${fn}${ln}`
        });
      }

      outputBox.value = JSON.stringify(profiles, null, 2);
      Toast.success('Mock Users Generated!');
    }

    setTimeout(() => generateProfiles(), 10);

    container.appendChild(header);
    container.appendChild(editorBox);
    return container;
  }

  // 3. Hash & Slug Generator
  static renderHashSlug() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('shield') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Hash & Slug Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Generate MD5, SHA-256 hashes and URL-friendly slugs in real-time.' })
        ])
      ])
    ]);

    let inputArea, slugBox, md5Box, sha256Box;

    const inputCard = createElement('div', { className: 'glass-card', style: 'padding: 16px; margin-bottom: 16px;' }, [
      createElement('label', { className: 'control-label', innerText: 'Input String:' }),
      (inputArea = createElement('input', {
        className: 'input-field',
        placeholder: 'Enter text (e.g. Hello World DevWorkspace)',
        value: 'Hello World Developer Workspace',
        onInput: () => updateHashes()
      }))
    ]);

    const resultBox = createElement('div', { className: 'controls-panel' }, [
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'URL Slug:' }),
        (slugBox = createElement('input', { className: 'input-field input-mono', readonly: 'true' }))
      ]),
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'MD5 Hash:' }),
        (md5Box = createElement('input', { className: 'input-field input-mono', readonly: 'true' }))
      ]),
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'SHA-256 Hash:' }),
        (sha256Box = createElement('input', { className: 'input-field input-mono', readonly: 'true' }))
      ])
    ]);

    async function updateHashes() {
      const val = inputArea.value;
      slugBox.value = CryptoUtils.slugify(val);
      md5Box.value = CryptoUtils.md5(val);
      sha256Box.value = await CryptoUtils.hashText('SHA-256', val);
    }

    setTimeout(() => updateHashes(), 10);

    container.appendChild(header);
    container.appendChild(inputCard);
    container.appendChild(resultBox);
    return container;
  }

  // 4. Lorem Ipsum Generator
  static renderLoremGenerator() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('fileText') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Lorem Ipsum Placeholder Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Generate dummy placeholder text paragraphs or words for design mockups.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerText: 'Generate Lorem',
        onClick: () => generate()
      })
    ]);

    let countInput, typeSelect, outputArea;

    const panel = createElement('div', { className: 'controls-panel', style: 'margin-bottom: 16px;' }, [
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Paragraph Count:' }),
        (countInput = createElement('input', {
          className: 'input-field',
          type: 'number',
          min: '1',
          max: '20',
          value: '3',
          onChange: () => generate()
        }))
      ])
    ]);

    const editorBox = createElement('div', { className: 'editor-box' }, [
      createElement('div', { className: 'editor-toolbar' }, [
        createElement('span', { innerText: 'Lorem Text Output' }),
        createElement('button', {
          className: 'btn btn-secondary',
          style: 'padding: 2px 8px; font-size: 0.75rem;',
          innerText: 'Copy Text',
          onClick: () => copyToClipboard(outputArea.value, () => Toast.success('Lorem copied!'))
        })
      ]),
      (outputArea = createElement('textarea', { className: 'editor-textarea', readonly: 'true' }))
    ]);

    function generate() {
      const pCount = parseInt(countInput.value) || 3;
      const baseParagraph = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';
      
      const paragraphs = [];
      for (let i = 0; i < pCount; i++) {
        paragraphs.push(baseParagraph);
      }
      outputArea.value = paragraphs.join('\n\n');
    }

    setTimeout(() => generate(), 10);

    container.appendChild(header);
    container.appendChild(panel);
    container.appendChild(editorBox);
    return container;
  }

  // 5. QR Code & Barcode Generator
  static renderQRBarcodeGenerator() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('image') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'QR Code & Barcode Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Generate high-res downloadable QR codes for URLs, text, and Wi-Fi networks.' })
        ])
      ])
    ]);

    let inputField, qrImage;

    const inputCard = createElement('div', { className: 'glass-card', style: 'padding: 16px; margin-bottom: 16px;' }, [
      createElement('label', { className: 'control-label', innerText: 'QR Code Content (URL or Text):' }),
      (inputField = createElement('input', {
        className: 'input-field',
        value: 'https://devworkspace.app',
        placeholder: 'Enter URL or text...',
        onInput: () => updateQR()
      }))
    ]);

    const previewPanel = createElement('div', { className: 'preview-panel', style: 'text-align: center; padding: 24px;' }, [
      (qrImage = createElement('img', {
        style: 'background: white; padding: 12px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); max-width: 220px;',
        alt: 'QR Code Preview'
      })),
      createElement('div', { style: 'margin-top: 16px;' }, [
        createElement('button', {
          className: 'btn btn-primary',
          innerHTML: `${getIcon('copy')} Download QR Code`,
          onClick: () => {
            const a = document.createElement('a');
            a.href = qrImage.src;
            a.target = '_blank';
            a.download = 'qrcode.png';
            a.click();
            Toast.success('Opening QR code image...');
          }
        })
      ])
    ]);

    function updateQR() {
      const text = encodeURIComponent(inputField.value.trim() || 'DevWorkspace');
      qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${text}`;
    }

    setTimeout(() => updateQR(), 10);

    container.appendChild(header);
    container.appendChild(inputCard);
    container.appendChild(previewPanel);
    return container;
  }
}
