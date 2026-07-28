/**
 * Time, Dates & Cron Suite
 */

import { createElement, getIcon, copyToClipboard } from '../../utils/dom.js';
import { Toast } from '../../components/Toast.js';

export class TimeTools {
  // 1. Unix Timestamp Converter
  static renderUnixTimestamp() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('clock') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Unix Timestamp Converter' }),
          createElement('p', { className: 'tool-desc', innerText: 'Convert Epoch Unix timestamps (seconds & milliseconds) to human readable dates.' })
        ])
      ])
    ]);

    let epochInput, humanOutput, liveEpochBadge;

    const topCard = createElement('div', { className: 'glass-card', style: 'padding: 20px; margin-bottom: 20px;' }, [
      createElement('div', { style: 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;' }, [
        createElement('h3', { innerText: 'Current Live Epoch Timestamp:', style: 'font-size: 0.9rem; font-weight: 600;' }),
        (liveEpochBadge = createElement('span', { className: 'badge badge-accent', innerText: Math.floor(Date.now() / 1000).toString() }))
      ]),
      createElement('div', { style: 'display: flex; gap: 10px;' }, [
        (epochInput = createElement('input', {
          className: 'input-field input-mono',
          value: Math.floor(Date.now() / 1000).toString(),
          placeholder: 'Epoch timestamp...',
          onInput: () => updateDate()
        })),
        createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Set Now',
          onClick: () => {
            epochInput.value = Math.floor(Date.now() / 1000).toString();
            updateDate();
          }
        })
      ])
    ]);

    const resultCard = createElement('div', { className: 'controls-panel' }, [
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Human Readable UTC Date:' }),
        (humanOutput = createElement('input', { className: 'input-field input-mono', readonly: 'true' }))
      ])
    ]);

    // Live clock interval
    setInterval(() => {
      liveEpochBadge.innerText = Math.floor(Date.now() / 1000).toString();
    }, 1000);

    function updateDate() {
      let num = parseInt(epochInput.value);
      if (isNaN(num)) return;
      if (num < 10000000000) num *= 1000; // convert seconds to ms if needed
      const d = new Date(num);
      humanOutput.value = d.toUTCString();
    }

    setTimeout(() => updateDate(), 10);

    container.appendChild(header);
    container.appendChild(topCard);
    container.appendChild(resultCard);
    return container;
  }

  // 2. Cron Expression Generator
  static renderCronGenerator() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('clock') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Cron Expression Generator' }),
          createElement('p', { className: 'tool-desc', innerText: 'Generate standard 5-part cron syntax with human descriptions.' })
        ])
      ]),
      createElement('button', {
        className: 'btn btn-primary',
        innerHTML: `${getIcon('copy')} Copy Cron`,
        onClick: () => copyToClipboard(cronOutput.value, () => Toast.success('Cron expression copied!'))
      })
    ]);

    let minSelect, hourSelect, cronOutput, descText;

    const panel = createElement('div', { className: 'controls-panel' }, [
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Schedule Preset:' }),
        (minSelect = createElement('select', { className: 'input-field', onChange: () => updateCron() }, [
          createElement('option', { value: '0 * * * *', innerText: 'Every hour at minute 0' }),
          createElement('option', { value: '*/15 * * * *', innerText: 'Every 15 minutes' }),
          createElement('option', { value: '0 0 * * *', innerText: 'Every day at midnight (00:00)' }),
          createElement('option', { value: '0 9 * * 1', innerText: 'Every Monday at 9:00 AM' })
        ]))
      ]),
      createElement('div', { className: 'control-group' }, [
        createElement('label', { className: 'control-label', innerText: 'Cron Expression String:' }),
        (cronOutput = createElement('input', { className: 'input-field input-mono', readonly: 'true' }))
      ])
    ]);

    function updateCron() {
      cronOutput.value = minSelect.value;
    }

    setTimeout(() => updateCron(), 10);

    container.appendChild(header);
    container.appendChild(panel);
    return container;
  }

  // 3. Pomodoro Timer
  static renderPomodoro() {
    const container = createElement('div', { className: 'tool-container' });

    const header = createElement('div', { className: 'tool-header' }, [
      createElement('div', { className: 'tool-title-group' }, [
        createElement('div', { className: 'tool-icon-wrapper', innerHTML: getIcon('clock') }),
        createElement('div', {}, [
          createElement('h2', { className: 'tool-title', innerText: 'Pomodoro Productivity Timer' }),
          createElement('p', { className: 'tool-desc', innerText: '25-minute focus work cycles with 5-minute break intervals.' })
        ])
      ])
    ]);

    let timeDisplay, startBtn, resetBtn, timerInterval = null, secondsLeft = 25 * 60, isRunning = false;

    const timerCard = createElement('div', {
      className: 'preview-panel',
      style: 'padding: 40px;'
    }, [
      (timeDisplay = createElement('h1', {
        innerText: '25:00',
        style: 'font-size: 4rem; font-weight: 700; font-family: var(--font-mono); color: var(--accent-color); margin-bottom: 20px;'
      })),
      createElement('div', { style: 'display: flex; gap: 12px;' }, [
        (startBtn = createElement('button', {
          className: 'btn btn-primary',
          innerText: 'Start Focus Cycle',
          onClick: () => toggleTimer()
        })),
        (resetBtn = createElement('button', {
          className: 'btn btn-secondary',
          innerText: 'Reset',
          onClick: () => resetTimer()
        }))
      ])
    ]);

    function toggleTimer() {
      if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.innerText = 'Resume';
      } else {
        isRunning = true;
        startBtn.innerText = 'Pause';
        timerInterval = setInterval(() => {
          secondsLeft--;
          updateDisplay();
          if (secondsLeft <= 0) {
            clearInterval(timerInterval);
            Toast.success('Pomodoro session completed! Take a break.');
          }
        }, 1000);
      }
    }

    function resetTimer() {
      clearInterval(timerInterval);
      isRunning = false;
      secondsLeft = 25 * 60;
      startBtn.innerText = 'Start Focus Cycle';
      updateDisplay();
    }

    function updateDisplay() {
      const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
      const s = (secondsLeft % 60).toString().padStart(2, '0');
      timeDisplay.innerText = `${m}:${s}`;
    }

    container.appendChild(header);
    container.appendChild(timerCard);
    return container;
  }
}
