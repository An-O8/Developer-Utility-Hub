/**
 * Formatters, Parsers & Encoders Utility
 */

export class FormatterUtils {
  static formatJSON(jsonStr, space = 2) {
    try {
      const parsed = JSON.parse(jsonStr);
      return { success: true, result: JSON.stringify(parsed, null, space) };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  static minifyJSON(jsonStr) {
    try {
      const parsed = JSON.parse(jsonStr);
      return { success: true, result: JSON.stringify(parsed) };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  static validateJSON(jsonStr) {
    try {
      JSON.parse(jsonStr);
      return { valid: true, message: 'Valid JSON' };
    } catch (e) {
      return { valid: false, message: e.message };
    }
  }

  static diffJSON(jsonStr1, jsonStr2) {
    try {
      const obj1 = JSON.parse(jsonStr1);
      const obj2 = JSON.parse(jsonStr2);
      
      const str1 = JSON.stringify(obj1, null, 2).split('\n');
      const str2 = JSON.stringify(obj2, null, 2).split('\n');

      const diff = [];
      const maxLines = Math.max(str1.length, str2.length);

      for (let i = 0; i < maxLines; i++) {
        const line1 = str1[i] || '';
        const line2 = str2[i] || '';
        
        if (line1 === line2) {
          diff.push({ type: 'same', text: line1, lineNum: i + 1 });
        } else {
          diff.push({ type: 'removed', text: line1, lineNum: i + 1 });
          diff.push({ type: 'added', text: line2, lineNum: i + 1 });
        }
      }
      return { success: true, diff };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  static formatXML(xmlStr) {
    let formatted = '';
    let reg = /(>)(<)(\/*)/g;
    xmlStr = xmlStr.replace(reg, '$1\r\n$2$3');
    let pad = 0;
    xmlStr.split('\r\n').forEach(node => {
      let indent = 0;
      if (node.match(/.+<\/\w[^>]*>$/)) {
        indent = 0;
      } else if (node.match(/^<\/\w/)) {
        if (pad !== 0) pad -= 1;
      } else if (node.match(/^<\w[^>]*[^\/]>.*$/)) {
        indent = 1;
      } else {
        indent = 0;
      }

      let padding = '';
      for (let i = 0; i < pad; i++) padding += '  ';
      formatted += padding + node + '\r\n';
      pad += indent;
    });
    return formatted.trim();
  }

  static decodeJWT(jwtStr) {
    try {
      const parts = jwtStr.split('.');
      if (parts.length !== 3) throw new Error('Invalid JWT format (must have 3 parts)');

      const header = JSON.parse(atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')));
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));

      let isExpired = false;
      let expDate = null;
      if (payload.exp) {
        expDate = new Date(payload.exp * 1000);
        isExpired = expDate < new Date();
      }

      return { success: true, header, payload, signature: parts[2], isExpired, expDate };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  static textToMorse(text) {
    const MORSE = {
      'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
      'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
      'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
      'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
      'Y': '-.--', 'Z': '--..', '1': '.----', '2': '..---', '3': '...--',
      '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..',
      '9': '----.', '0': '-----', ' ': '/'
    };
    return text.toUpperCase().split('').map(char => MORSE[char] || char).join(' ');
  }

  static playMorseAudio(morseStr) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      let time = ctx.currentTime;

      morseStr.split('').forEach(char => {
        if (char === '.' || char === '-') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = 600;
          const duration = char === '.' ? 0.1 : 0.3;
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(time);
          osc.stop(time + duration);
          time += duration + 0.1;
        } else if (char === ' ' || char === '/') {
          time += 0.2;
        }
      });
    } catch (e) {
      console.error('Web Audio API not supported', e);
    }
  }
}
