// This file manages the browser Screen Wake Lock API.
// It keeps the screen from dimming or locking during a tournament.

// Define WakeLockSentinel interface for browser environment.
interface WakeLockSentinelLike {
  released: boolean;
  release(): Promise<void>;
  addEventListener(type: string, listener: () => void): void;
}

class WakeLockService {
  private sentinel: WakeLockSentinelLike | null = null;
  private isRequested: boolean = false;

  constructor() {
    // Re-acquire lock if tab was hidden and becomes visible again.
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && this.isRequested) {
          this.requestLock();
        }
      });
    }
  }

  // Check if the current browser supports the Screen Wake Lock API.
  public isSupported(): boolean {
    return typeof navigator !== 'undefined' && 'wakeLock' in navigator;
  }

  // Request the screen stay awake.
  public async requestLock(): Promise<boolean> {
    this.isRequested = true;
    if (!this.isSupported()) {
      return false;
    }

    try {
      const nav = navigator as unknown as {
        wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
      };
      if (nav.wakeLock) {
        this.sentinel = await nav.wakeLock.request('screen');
        this.sentinel.addEventListener('release', () => {
          this.sentinel = null;
        });
        return true;
      }
    } catch {
      // Screen lock can fail if battery saver is on or permission is denied.
      this.sentinel = null;
    }
    return false;
  }

  // Release the screen wake lock so normal device sleeping resumes.
  public async releaseLock(): Promise<void> {
    this.isRequested = false;
    if (this.sentinel && !this.sentinel.released) {
      try {
        await this.sentinel.release();
      } catch {
        // Ignore release error.
      }
    }
    this.sentinel = null;
  }
}

// Export singleton wake lock service.
export const wakeLockService = new WakeLockService();
