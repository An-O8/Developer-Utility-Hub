/**
 * Web Design Tools Suite
 */

import { createElement, getIcon, copyToClipboard } from '../../utils/dom.js';
import { Toast } from '../../components/Toast.js';

export class WebDesignTools {
  // 1. Color & Gradient Picker
  static renderColorGradient() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('palette') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Color & Gradient Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Create CSS linear/radial gradients and copy production CSS code.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('copy')} Copy CSS`,
        onClick: () => copyToClipboard(cssOutput.value, () => Toast.success('Gradient CSS copied!'))
      })
    ]);

    let color1Input, color2Input, angleInput, previewStage, cssOutput;

    const stage = createElement('div', { className: 'generator-stage' }, [
      createElement('div', { className: 'controls-panel' }, [
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Color 1:' }),
          (color1Input = createElement('input', {
            type: 'color',
            value: '#6366f1',
            style: 'width: 100%; height: 40px; cursor: pointer;',
            onInput: () => updateGradient()
          }))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Color 2:' }),
          (color2Input = createElement('input', {
            type: 'color',
            value: '#8b5cf6',
            style: 'width: 100%; height: 40px; cursor: pointer;',
            onInput: () => updateGradient()
          }))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Angle (Deg):' }),
          (angleInput = createElement('input', {
            type: 'range',
            min: '0',
            max: '360',
            value: '135',
            onInput: () => updateGradient()
          }))
        ])
      ]),
      createElement('div', { className: 'preview-panel' }, [
        (previewStage = createElement('div', {
          style: 'width: 100%; height: 200px; border-radius: var(--radius-md); border: 1px solid var(--border-glass); margin-bottom: 12px;'
        })),
        (cssOutput = createElement('input', { className: 'input-field input-mono', readonly: 'true' }))
      ])
    ]);

    function updateGradient() {
      const css = `background: linear-gradient(${angleInput.value}deg, ${color1Input.value}, ${color2Input.value});`;
      previewStage.style.background = `linear-gradient(${angleInput.value}deg, ${color1Input.value}, ${color2Input.value})`;
      cssOutput.value = css;
    }

    setTimeout(() => updateGradient(), 10);

    container.appendChild(header);
    container.appendChild(stage);
    return container;
  }

  // 2. Glassmorphism Generator
  static renderGlassmorphism() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('palette') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Glassmorphism Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Adjust blur, opacity, border, and preview translucent glass UI effects.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('copy')} Copy CSS`,
        onClick: () => copyToClipboard(cssOutput.value, () => Toast.success('Glass CSS copied!'))
      })
    ]);

    let blurInput, opacityInput, borderInput, previewBox, cssOutput;

    const stage = createElement('div', { className: 'generator-stage' }, [
      createElement('div', { className: 'controls-panel' }, [
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Backdrop Blur (px):' }),
          (blurInput = createElement('input', { type: 'range', min: '0', max: '30', value: '16', onInput: () => updateGlass() }))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Background Opacity:' }),
          (opacityInput = createElement('input', { type: 'range', min: '0.05', max: '0.9', step: '0.05', value: '0.25', onInput: () => updateGlass() }))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Border Opacity:' }),
          (borderInput = createElement('input', { type: 'range', min: '0', max: '0.5', step: '0.05', value: '0.15', onInput: () => updateGlass() }))
        ])
      ]),
      createElement('div', {
        className: 'preview-panel',
        style: 'background: radial-gradient(circle, #6366f1, #8b5cf6, #ec4899);'
      }, [
        (previewBox = createElement('div', {
          style: 'width: 240px; height: 160px; border-radius: var(--radius-md); padding: 20px; color: white; display: flex; flex-direction: column; justify-content: center; align-items: center;'
        }, [
          createElement('h4', { innerText: 'Glass Card', style: 'font-weight: 700;' }),
          createElement('p', { innerText: 'Translucent Preview', style: 'font-size: 0.8rem; opacity: 0.8;' })
        ])),
        (cssOutput = createElement('textarea', {
          className: 'input-field input-mono',
          style: 'height: 80px; margin-top: 12px;',
          readonly: 'true'
        }))
      ])
    ]);

    function updateGlass() {
      const css = `background: rgba(255, 255, 255, ${opacityInput.value});\nbackdrop-filter: blur(${blurInput.value}px);\n-webkit-backdrop-filter: blur(${blurInput.value}px);\nborder: 1px solid rgba(255, 255, 255, ${borderInput.value});\nborder-radius: 16px;`;
      previewBox.style.background = `rgba(255, 255, 255, ${opacityInput.value})`;
      previewBox.style.backdropFilter = `blur(${blurInput.value}px)`;
      previewBox.style.webkitBackdropFilter = `blur(${blurInput.value}px)`;
      previewBox.style.border = `1px solid rgba(255, 255, 255, ${borderInput.value})`;
      cssOutput.value = css;
    }

    setTimeout(() => updateGlass(), 10);

    container.appendChild(header);
    container.appendChild(stage);
    return container;
  }

  // 3. Flexbox & Grid Builder
  static renderFlexGrid() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('columns') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Flexbox Playground' }),
          createElement('p', { className: 'tool-desc', innerText: 'Interactive alignment, direction, and gap controls for CSS Flexbox layouts.' })
        ])
      ])
    ]);

    let dirSelect, justifySelect, alignSelect, flexContainer;

    const stage = createElement('div', { className: 'generator-stage' }, [
      createElement('div', { className: 'controls-panel' }, [
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'flex-direction:' }),
          (dirSelect = createElement('select', { className: 'input-field', onChange: () => updateFlex() }, [
            createElement('option', { value: 'row', innerText: 'row' }),
            createElement('option', { value: 'column', innerText: 'column' }),
            createElement('option', { value: 'row-reverse', innerText: 'row-reverse' })
          ]))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'justify-content:' }),
          (justifySelect = createElement('select', { className: 'input-field', onChange: () => updateFlex() }, [
            createElement('option', { value: 'flex-start', innerText: 'flex-start' }),
            createElement('option', { value: 'center', innerText: 'center' }),
            createElement('option', { value: 'space-between', innerText: 'space-between' }),
            createElement('option', { value: 'space-around', innerText: 'space-around' })
          ]))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'align-items:' }),
          (alignSelect = createElement('select', { className: 'input-field', onChange: () => updateFlex() }, [
            createElement('option', { value: 'center', innerText: 'center' }),
            createElement('option', { value: 'flex-start', innerText: 'flex-start' }),
            createElement('option', { value: 'flex-end', innerText: 'flex-end' }),
            createElement('option', { value: 'stretch', innerText: 'stretch' })
          ]))
        ])
      ]),
      createElement('div', { className: 'preview-panel' }, [
        (flexContainer = createElement('div', {
          style: 'width: 100%; height: 260px; background: var(--bg-primary); border: 1px dashed var(--accent-color); border-radius: var(--radius-md); padding: 12px; display: flex; gap: 10px;'
        }, [
          createElement('div', { className: 'glass-card', style: 'padding: 12px 20px; font-weight:700;', innerText: 'Item 1' }),
          createElement('div', { className: 'glass-card', style: 'padding: 12px 20px; font-weight:700;', innerText: 'Item 2' }),
          createElement('div', { className: 'glass-card', style: 'padding: 12px 20px; font-weight:700;', innerText: 'Item 3' })
        ]))
      ])
    ]);

    function updateFlex() {
      flexContainer.style.flexDirection = dirSelect.value;
      flexContainer.style.justifyContent = justifySelect.value;
      flexContainer.style.alignItems = alignSelect.value;
    }

    container.appendChild(header);
    container.appendChild(stage);
    return container;
  }

  // 4. CSS Box Shadow & Border Radius
  static renderShadowBorder() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('palette') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'CSS Shadow & Border Radius Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Configure box-shadow blur, spread, X/Y offsets, and border radii with copyable CSS.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('copy')} Copy CSS`,
        onClick: () => copyToClipboard(cssOutput.value, () => Toast.success('Shadow CSS copied!'))
      })
    ]);

    let blurInput, spreadInput, xInput, yInput, radiusInput, previewBox, cssOutput;

    const stage = createElement('div', { className: 'generator-stage' }, [
      createElement('div', { className: 'controls-panel' }, [
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Blur Radius (px):' }),
          (blurInput = createElement('input', { type: 'range', min: '0', max: '50', value: '20', onInput: () => updateShadow() }))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Spread Radius (px):' }),
          (spreadInput = createElement('input', { type: 'range', min: '-20', max: '30', value: '0', onInput: () => updateShadow() }))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Offset X (px):' }),
          (xInput = createElement('input', { type: 'range', min: '-30', max: '30', value: '0', onInput: () => updateShadow() }))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Offset Y (px):' }),
          (yInput = createElement('input', { type: 'range', min: '-30', max: '30', value: '10', onInput: () => updateShadow() }))
        ]),
        createElement('div', { className: 'control-group' }, [
          createElement('label', { className: 'control-label', innerText: 'Border Radius (px):' }),
          (radiusInput = createElement('input', { type: 'range', min: '0', max: '50', value: '16', onInput: () => updateShadow() }))
        ])
      ]),
      createElement('div', { className: 'preview-panel' }, [
        (previewBox = createElement('div', {
          style: 'width: 200px; height: 160px; background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center; font-weight:700;'
        }, [
          createElement('span', { innerText: 'Card Preview' })
        ])),
        (cssOutput = createElement('input', { className: 'input-field input-mono', style: 'margin-top: 16px;', readonly: 'true' }))
      ])
    ]);

    function updateShadow() {
      const shadowStr = `${xInput.value}px ${yInput.value}px ${blurInput.value}px ${spreadInput.value}px rgba(0, 0, 0, 0.25)`;
      const css = `box-shadow: ${shadowStr};\nborder-radius: ${radiusInput.value}px;`;
      previewBox.style.boxShadow = shadowStr;
      previewBox.style.borderRadius = `${radiusInput.value}px`;
      cssOutput.value = css;
    }

    setTimeout(() => updateShadow(), 10);

    container.appendChild(header);
    container.appendChild(stage);
    return container;
  }

  // 5. SVG Blob & Wave Generator
  static renderSVGBlobWave() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('image') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'SVG Blob & Wave Builder' }),
          createElement('p', { className: 'tool-desc', innerText: 'Generate organic smooth SVG shape blobs and hero divider waves.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('copy')} Copy SVG Code`,
        onClick: () => copyToClipboard(svgOutput.value, () => Toast.success('SVG code copied!'))
      })
    ]);

    let blobPreview, svgOutput;

    const stage = createElement('div', { className: 'generator-stage' }, [
      createElement('div', { className: 'preview-panel', style: 'flex: 1; min-height: 240px; text-align: center;' }, [
        (blobPreview = createElement('div', { style: 'width: 100%; height: 200px; display: flex; align-items: center; justify-content: center;' })),
        (svgOutput = createElement('textarea', { className: 'input-field input-mono', style: 'height: 90px; margin-top: 12px;', readonly: 'true' }))
      ])
    ]);

    function generateBlob() {
      const svgCode = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path fill="#6366f1" d="M44.7,-67.6C56.7,-59.2,64.2,-44.8,70.1,-29.9C76,-15,80.3,0.3,77.7,14.8C75.1,29.3,65.6,43,53.8,53.2C42,63.4,27.9,70.1,12.7,72.2C-2.5,74.3,-18.8,71.8,-32.8,64.3C-46.8,56.8,-58.5,44.3,-65.4,29.7C-72.3,15.1,-74.4,-1.6,-70.7,-16.9C-67,-32.2,-57.5,-46.1,-44.5,-54.3C-31.5,-62.5,-15.8,-65,-0.1,-64.9C15.6,-64.8,32.7,-76,44.7,-67.6Z" transform="translate(100 100)" />
</svg>`;
      blobPreview.innerHTML = svgCode;
      svgOutput.value = svgCode;
    }

    setTimeout(() => generateBlob(), 10);

    container.appendChild(header);
    container.appendChild(stage);
    return container;
  }

  // 6. Responsive Viewport Simulator
  static renderResponsiveSimulator() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('maximize') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Responsive Viewport Simulator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Test responsive web layouts across Mobile (375px), Tablet (768px), and Desktop (1024px).' })
        ])
      ])
    ]);

    let iframeBox, urlField;

    const controls = createElement('div', { className: 'controls-panel', style: 'margin-bottom: 16px;' }, [
      createElement('div', { style: 'display: flex; gap: 10px; flex-wrap: wrap; align-items: center;' }, [
        (urlField = createElement('input', {
          className: 'input-field',
          style: 'flex: 1; min-width: 200px;',
          value: window.location.href,
          placeholder: 'URL to preview...'
        })),
        createElement('button', { className: 'btn btn-secondary', innerText: '📱 Mobile (375px)', onClick: () => resize(375) }),
        createElement('button', { className: 'btn btn-secondary', innerText: 'Tablet (768px)', onClick: () => resize(768) }),
        createElement('button', { className: 'btn btn-secondary', innerText: '💻 Desktop (1024px)', onClick: () => resize(1024) })
      ])
    ]);

    const previewWrapper = createElement('div', {
      className: 'preview-panel',
      style: 'display: flex; justify-content: center; overflow-x: auto; padding: 20px;'
    }, [
      (iframeBox = createElement('iframe', {
        src: window.location.href,
        style: 'width: 375px; height: 500px; border: 2px solid var(--accent-color); border-radius: 12px; background: white; transition: width 0.3s ease;'
      }))
    ]);

    function resize(w) {
      iframeBox.style.width = `${w}px`;
      if (urlField.value !== iframeBox.src) iframeBox.src = urlField.value;
    }

    container.appendChild(header);
    container.appendChild(controls);
    container.appendChild(previewWrapper);
    return container;
  }
}
