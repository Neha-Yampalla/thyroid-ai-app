/**
 * Daily limit utilities to prevent multiple manual entries per day
 */

const DAILY_LIMIT_KEY = 'thyroid_daily_manual_entries';
const MAX_ENTRIES_PER_DAY = 3; // Allow up to 3 manual entries per day

export interface DailyEntry {
  date: string; // YYYY-MM-DD format
  count: number;
  lastEntryTime: string; // ISO timestamp
}

export class DailyLimitManager {
  /**
   * Check if user can make another manual entry today
   */
  static canMakeEntry(): { allowed: boolean; remainingEntries: number; lastEntryTime?: string } {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const stored = this.getStoredEntries();
    
    const todayEntry = stored.find(entry => entry.date === today);
    
    if (!todayEntry) {
      return { allowed: true, remainingEntries: MAX_ENTRIES_PER_DAY };
    }
    
    const remaining = MAX_ENTRIES_PER_DAY - todayEntry.count;
    return {
      allowed: remaining > 0,
      remainingEntries: Math.max(0, remaining),
      lastEntryTime: todayEntry.lastEntryTime
    };
  }

  /**
   * Record a new manual entry
   */
  static recordEntry(): void {
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toISOString();
    const stored = this.getStoredEntries();
    
    const todayEntry = stored.find(entry => entry.date === today);
    
    if (todayEntry) {
      todayEntry.count += 1;
      todayEntry.lastEntryTime = now;
    } else {
      stored.push({
        date: today,
        count: 1,
        lastEntryTime: now
      });
    }
    
    // Keep only last 7 days of data
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const cutoffDate = sevenDaysAgo.toISOString().split('T')[0];
    
    const filtered = stored.filter(entry => entry.date >= cutoffDate);
    
    localStorage.setItem(DAILY_LIMIT_KEY, JSON.stringify(filtered));
  }

  /**
   * Get stored daily entries
   */
  private static getStoredEntries(): DailyEntry[] {
    try {
      const stored = localStorage.getItem(DAILY_LIMIT_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  /**
   * Reset daily limit (for testing or admin purposes)
   */
  static resetDailyLimit(): void {
    localStorage.removeItem(DAILY_LIMIT_KEY);
  }

  /**
   * Get daily limit status for display
   */
  static getDailyStatus(): {
    todayCount: number;
    maxPerDay: number;
    remaining: number;
    lastEntryTime?: string;
  } {
    const today = new Date().toISOString().split('T')[0];
    const stored = this.getStoredEntries();
    const todayEntry = stored.find(entry => entry.date === today);
    
    return {
      todayCount: todayEntry?.count || 0,
      maxPerDay: MAX_ENTRIES_PER_DAY,
      remaining: Math.max(0, MAX_ENTRIES_PER_DAY - (todayEntry?.count || 0)),
      lastEntryTime: todayEntry?.lastEntryTime
    };
  }
}
