/**
 * Calculators Suite: Scientific & Unit Converters
 */

import { createElement, getIcon } from '../../utils/dom.js';

export class CalculatorTools {
  // 1. Scientific Calculator
  static renderScientificCalc() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('calculator') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Scientific Calculator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Comprehensive scientific calculator with trigonometric, logarithmic, exponential, and algebraic functions.' })
        ])
      ])
    ]);

    let displayInput, modeIndicator, degBtn;
    let isDeg = true;

    const calcCard = createElement('div', {
      className: 'glass-card',
      style: 'max-width: 480px; margin: 0 auto; padding: 24px; border-radius: 16px;'
    }, [
      createElement('div', { style: 'position: relative; margin-bottom: 16px;' }, [
        (modeIndicator = createElement('span', {
          style: 'position: absolute; top: 8px; left: 12px; font-size: 0.75rem; font-weight: 700; color: var(--accent-color); font-family: var(--font-mono); z-index: 2;',
          innerText: 'DEG'
        })),
        (displayInput = createElement('input', {
          className: 'input-field input-mono',
          style: 'height: 60px; font-size: 1.6rem; text-align: right; padding-top: 18px; border-radius: 12px; font-weight: 600;',
          readonly: 'true',
          value: '0'
        }))
      ]),
      createElement('div', {
        style: 'display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px;'
      }, [
        // Row 1
        (degBtn = this.btn('DEG', () => toggleDegRad(), 'btn-secondary', 'font-size: 0.8rem; text-transform: uppercase; font-weight: 800;')),
        this.btn('sin', () => appendFunc('sin('), 'btn-secondary'),
        this.btn('cos', () => appendFunc('cos('), 'btn-secondary'),
        this.btn('tan', () => appendFunc('tan('), 'btn-secondary'),
        this.btn('C', () => clearAll(), 'btn-secondary', 'color: #ef4444; font-weight: 700;'),

        // Row 2
        this.btn('ln', () => appendFunc('ln('), 'btn-secondary'),
        this.btn('log', () => appendFunc('log('), 'btn-secondary'),
        this.btn('√', () => appendFunc('sqrt('), 'btn-secondary'),
        this.btn('x²', () => append('^2'), 'btn-secondary'),
        this.btn('DEL', () => backspace(), 'btn-secondary', 'color: #f59e0b; font-weight: 700; font-size: 0.85rem;'),

        // Row 3
        this.btn('π', () => append('π'), 'btn-secondary'),
        this.btn('e', () => append('e'), 'btn-secondary'),
        this.btn('(', () => append('('), 'btn-secondary'),
        this.btn(')', () => append(')'), 'btn-secondary'),
        this.btn('÷', () => append('/'), 'btn-primary', 'font-size: 1.2rem;'),

        // Row 4
        this.btn('7', () => append('7')),
        this.btn('8', () => append('8')),
        this.btn('9', () => append('9')),
        this.btn('×', () => append('*'), 'btn-primary', 'font-size: 1.2rem;'),
        this.btn('x^y', () => append('^'), 'btn-secondary'),

        // Row 5
        this.btn('4', () => append('4')),
        this.btn('5', () => append('5')),
        this.btn('6', () => append('6')),
        this.btn('-', () => append('-'), 'btn-primary', 'font-size: 1.2rem;'),
        this.btn('%', () => append('/100'), 'btn-secondary'),

        // Row 6
        this.btn('1', () => append('1')),
        this.btn('2', () => append('2')),
        this.btn('3', () => append('3')),
        this.btn('+', () => append('+'), 'btn-primary', 'font-size: 1.2rem;'),
        this.btn('±', () => toggleSign(), 'btn-secondary'),

        // Row 7
        this.btn('0', () => append('0')),
        this.btn('.', () => append('.')),
        this.btn('x!', () => factorial(), 'btn-secondary'),
        this.btn('=', () => calculate(), 'btn-primary', 'grid-column: span 2; font-size: 1.4rem; font-weight: 800;')
      ])
    ]);

    function toggleDegRad() {
      isDeg = !isDeg;
      modeIndicator.innerText = isDeg ? 'DEG' : 'RAD';
      degBtn.innerText = isDeg ? 'DEG' : 'RAD';
    }

    function clearAll() {
      displayInput.value = '0';
    }

    function backspace() {
      if (displayInput.value === 'Error' || displayInput.value.length <= 1) {
        displayInput.value = '0';
      } else {
        displayInput.value = displayInput.value.slice(0, -1);
      }
    }

    function append(char) {
      if (displayInput.value === '0' || displayInput.value === 'Error') {
        displayInput.value = char;
      } else {
        displayInput.value += char;
      }
    }

    function appendFunc(funcName) {
      if (displayInput.value === '0' || displayInput.value === 'Error') {
        displayInput.value = funcName;
      } else {
        displayInput.value += funcName;
      }
    }

    function toggleSign() {
      const val = displayInput.value;
      if (val === '0' || val === 'Error') return;
      if (val.startsWith('-')) {
        displayInput.value = val.substring(1);
      } else {
        displayInput.value = '-' + val;
      }
    }

    function factorial() {
      try {
        const n = parseInt(displayInput.value);
        if (isNaN(n) || n < 0) {
          displayInput.value = 'Error';
          return;
        }
        let res = 1;
        for (let i = 2; i <= n; i++) res *= i;
        displayInput.value = res.toString();
      } catch (e) {
        displayInput.value = 'Error';
      }
    }

    function calculate() {
      try {
        let expr = displayInput.value;
        if (!expr || expr === 'Error') return;

        // Replace constants
        expr = expr.replace(/π/g, 'Math.PI').replace(/e/g, 'Math.E');

        // Handle Trigonometric functions with DEG vs RAD
        if (isDeg) {
          expr = expr.replace(/sin\(([^)]+)\)/g, 'Math.sin(($1) * Math.PI / 180)');
          expr = expr.replace(/cos\(([^)]+)\)/g, 'Math.cos(($1) * Math.PI / 180)');
          expr = expr.replace(/tan\(([^)]+)\)/g, 'Math.tan(($1) * Math.PI / 180)');
        } else {
          expr = expr.replace(/sin\(/g, 'Math.sin(');
          expr = expr.replace(/cos\(/g, 'Math.cos(');
          expr = expr.replace(/tan\(/g, 'Math.tan(');
        }

        expr = expr.replace(/log\(/g, 'Math.log10(');
        expr = expr.replace(/ln\(/g, 'Math.log(');
        expr = expr.replace(/sqrt\(/g, 'Math.sqrt(');
        expr = expr.replace(/√\(/g, 'Math.sqrt(');
        expr = expr.replace(/\^/g, '**');

        let result = eval(expr);
        if (typeof result === 'number') {
          if (!Number.isInteger(result)) {
            result = parseFloat(result.toFixed(10));
          }
          displayInput.value = result.toString();
        }
      } catch (e) {
        displayInput.value = 'Error';
      }
    }

    container.appendChild(header);
    container.appendChild(calcCard);
    return container;
  }

  // 2. Unit & Percentage Calculator
  static renderUnitConverter() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('calculator') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Unit & Percentage Calculator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Convert storage bytes (KB, MB, GB, TB), length, weight, and calculate percentages.' })
        ])
      ])
    ]);

    let inputVal, fromUnit, toUnit, resultField;

    const panel = createElement('div', { className: 'glass-card', style: 'padding: 20px; max-width: 500px; margin: 0 auto;' }, [
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Value to Convert:' }),
        (inputVal = createElement('input', { className: 'input-field', type: 'number', value: '1024', onInput: () => convert() }))
      ]),
      createElement('div', { style: 'display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px;' }, [
        createElement('div', {}, [
          createElement('label', { className: 'control-label', innerText: 'From Unit:' }),
          (fromUnit = createElement('select', { className: 'input-field', onChange: () => convert() }, [
            createElement('option', { value: 'MB', innerText: 'Megabytes (MB)' }),
            createElement('option', { value: 'GB', innerText: 'Gigabytes (GB)' }),
            createElement('option', { value: 'KB', innerText: 'Kilobytes (KB)' }),
            createElement('option', { value: 'Bytes', innerText: 'Bytes' })
          ]))
        ]),
        createElement('div', {}, [
          createElement('label', { className: 'control-label', innerText: 'To Unit:' }),
          (toUnit = createElement('select', { className: 'input-field', onChange: () => convert() }, [
            createElement('option', { value: 'GB', innerText: 'Gigabytes (GB)' }),
            createElement('option', { value: 'MB', innerText: 'Megabytes (MB)' }),
            createElement('option', { value: 'KB', innerText: 'Kilobytes (KB)' }),
            createElement('option', { value: 'Bytes', innerText: 'Bytes' })
          ]))
        ])
      ]),
      createElement('div', { style: 'margin-top: 16px;' }, [
        createElement('label', { className: 'control-label', innerText: 'Converted Result:' }),
        (resultField = createElement('input', { className: 'input-field input-mono', readonly: 'true' }))
      ])
    ]);

    function convert() {
      const v = parseFloat(inputVal.value) || 0;
      const multipliers = { Bytes: 1, KB: 1024, MB: 1024 * 1024, GB: 1024 * 1024 * 1024 };
      const bytes = v * (multipliers[fromUnit.value] || 1);
      const res = bytes / (multipliers[toUnit.value] || 1);
      resultField.value = `${res} ${toUnit.value}`;
    }

    setTimeout(() => convert(), 10);

    container.appendChild(header);
    container.appendChild(panel);
    return container;
  }

  static btn(label, onClick, cls = 'btn-secondary', customStyle = '') {
    return createElement('button', {
      className: `btn ${cls}`,
      style: `height: 44px; font-size: 1.05rem; font-weight: 700; ${customStyle}`,
      innerText: label,
      onClick
    });
  }
}
