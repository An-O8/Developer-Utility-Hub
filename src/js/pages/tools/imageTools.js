/**
 * Image & Media Suite: Resizer, SVG Viewer, Favicon Generator
 */

import { createElement, getIcon, copyToClipboard } from '../../utils/dom.js';
import { Toast } from '../../components/Toast.js';

export class ImageTools {
  // 1. Image Resizer & Compressor
  static renderImageResizer() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('image') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Image Resizer & Compressor' }),
          createElement('p', { className: 'tool-desc', innerText: 'Resize and compress PNG/JPEG images client-side using HTML5 Canvas.' })
        ])
      ])
    ]);

    let fileInput, widthInput, heightInput, canvas, downloadBtn, imgPreview;

    const panel = createElement('div', { className: 'glass-card', style: 'padding: 20px; margin-bottom: 16px;' }, [
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Select Image File:' }),
        (fileInput = createElement('input', {
          type: 'file',
          accept: 'image/*',
          className: 'input-field',
          onChange: (e) => handleFileSelect(e)
        }))
      ]),
      createElement('div', { style: 'display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px;' }, [
        createElement('div', {}, [
          createElement('label', { className: 'control-label', innerText: 'Target Width (px):' }),
          (widthInput = createElement('input', { className: 'input-field', type: 'number', value: '800' }))
        ]),
        createElement('div', {}, [
          createElement('label', { className: 'control-label', innerText: 'Target Height (px):' }),
          (heightInput = createElement('input', { className: 'input-field', type: 'number', value: '600' }))
        ])
      ]),
      createElement('div', { style: 'margin-top: 16px;' }, [
        (downloadBtn = createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Process & Download Image',
          onClick: () => processImage()
        }))
      ])
    ]);

    let loadedImg = null;

    function handleFileSelect(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        loadedImg = new Image();
        loadedImg.onload = () => {
          widthInput.value = loadedImg.width;
          heightInput.value = loadedImg.height;
          Toast.success(`Loaded image: ${loadedImg.width}x${loadedImg.height}`);
        };
        loadedImg.src = evt.target.result;
      };
      reader.readAsDataURL(file);
    }

    function processImage() {
      if (!loadedImg) {
        Toast.error('Please upload an image first');
        return;
      }
      const cvs = document.createElement('canvas');
      const w = parseInt(widthInput.value) || loadedImg.width;
      const h = parseInt(heightInput.value) || loadedImg.height;
      cvs.width = w;
      cvs.height = h;
      const ctx = cvs.getContext('2d');
      ctx.drawImage(loadedImg, 0, 0, w, h);

      const a = document.createElement('a');
      a.download = 'resized-image.png';
      a.href = cvs.toDataURL('image/png');
      a.click();
      Toast.success('Resized image downloaded!');
    }

    container.appendChild(header);
    container.appendChild(panel);
    return container;
  }

  // 2. SVG Viewer & Optimizer
  static renderSVGViewer() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('image') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'SVG Viewer & Code Inspector' }),
          createElement('p', { className: 'tool-desc', innerText: 'Paste SVG markup to render live vector previews and copy minified code.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('copy')} Copy Code`,
        onClick: () => copyToClipboard(svgInput.value, () => Toast.success('SVG code copied!'))
      })
    ]);

    let svgInput, previewBox;

    const grid = createElement('div', { className: 'editor-grid' }, [
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'SVG Markup' })]),
        (svgInput = createElement('textarea', {
          className: 'editor-textarea',
          placeholder: '<svg width="100" height="100"><circle cx="50" cy="50" r="40" fill="#6366f1" /></svg>',
          onInput: () => renderPreview()
        }))
      ]),
      createElement('div', { className: 'editor-box' }, [
        createElement('div', { className: 'editor-toolbar' }, [createElement('span', { innerText: 'Vector Render' })]),
        (previewBox = createElement('div', {
          style: 'padding: 20px; display: flex; align-items: center; justify-content: center; min-height: 200px;'
        }))
      ])
    ]);

    function renderPreview() {
      previewBox.innerHTML = svgInput.value || '<span style="color:var(--text-muted)">Paste SVG code to preview...</span>';
    }

    container.appendChild(header);
    container.appendChild(grid);
    return container;
  }

  // 3. Favicon Generator
  static renderFaviconGenerator() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('image') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Favicon Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Generate 16x16, 32x32, and 64x64 browser favicons from any icon image.' })
        ])
      ])
    ]);

    let fileInput, previewGrid;

    const card = createElement('div', { className: 'glass-card', style: 'padding: 20px;' }, [
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Select Base Logo/Icon:' }),
        (fileInput = createElement('input', {
          type: 'file',
          accept: 'image/*',
          className: 'input-field',
          onChange: (e) => generateFavicons(e)
        }))
      ]),
      (previewGrid = createElement('div', { style: 'display: flex; gap: 20px; margin-top: 20px; align-items: flex-end;' }))
    ]);

    function generateFavicons(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const img = new Image();
        img.onload = () => {
          previewGrid.innerHTML = '';
          [16, 32, 64].forEach(size => {
            const cvs = document.createElement('canvas');
            cvs.width = size;
            cvs.height = size;
            const ctx = cvs.getContext('2d');
            ctx.drawImage(img, 0, 0, size, size);

            const box = createElement('div', { style: 'text-align: center;' }, [
              createElement('img', { src: cvs.toDataURL('image/png'), style: `width: ${Math.max(size, 32)}px; height: ${Math.max(size, 32)}px; border: 1px solid var(--border-color); padding: 4px; border-radius: 4px;` }),
              createElement('div', { style: 'font-size: 0.75rem; margin-top: 4px;', innerText: `${size}x${size}` })
            ]);
            previewGrid.appendChild(box);
          });
          Toast.success('Favicon sizes generated!');
        };
        img.src = evt.target.result;
      };
      reader.readAsDataURL(file);
    }

    container.appendChild(header);
    container.appendChild(card);
    return container;
  }
}
