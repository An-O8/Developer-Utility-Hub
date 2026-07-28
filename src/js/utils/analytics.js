/**
 * Tool Usage Analytics & Recent Activity Manager
 */

import { StorageManager } from './storage.js';

const ANALYTICS_KEY = 'devworkspace_analytics';
const TIMELINE_KEY = 'devworkspace_timeline';

export class AnalyticsManager {
  static trackToolUsage(toolId, toolName) {
    const data = StorageManager.getItem(ANALYTICS_KEY, { counts: {}, lastUsed: {} });
    
    // Increment count
    data.counts[toolId] = (data.counts[toolId] || 0) + 1;
    data.lastUsed[toolId] = Date.now();
    
    StorageManager.setItem(ANALYTICS_KEY, data);

    // Track activity timeline entry
    const timeline = StorageManager.getItem(TIMELINE_KEY, []);
    timeline.unshift({
      id: Date.now().toString(),
      toolId,
      toolName,
      timestamp: Date.now()
    });

    // Keep max 50 entries
    if (timeline.length > 50) timeline.pop();
    StorageManager.setItem(TIMELINE_KEY, timeline);
  }

  static getStats() {
    return StorageManager.getItem(ANALYTICS_KEY, { counts: {}, lastUsed: {} });
  }

  static getTimeline() {
    return StorageManager.getItem(TIMELINE_KEY, []);
  }

  static getMostUsedTools(limit = 6) {
    const stats = this.getStats();
    const sorted = Object.entries(stats.counts).sort((a, b) => b[1] - a[1]);
    return sorted.slice(0, limit).map(([toolId, count]) => ({ toolId, count }));
  }

  static getRecentTools(limit = 6) {
    const stats = this.getStats();
    const sorted = Object.entries(stats.lastUsed).sort((a, b) => b[1] - a[1]);
    return sorted.slice(0, limit).map(([toolId, timestamp]) => ({ toolId, timestamp }));
  }
}
