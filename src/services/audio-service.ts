// This file plays audio chimes using the browser Web Audio API.
// It generates sound mathematically without requiring any external audio files.

class AudioService {
  private audioContext: AudioContext | null = null;
  private isMuted: boolean = false;

  constructor() {
    // Check if muted preference was saved previously.
    const saved = localStorage.getItem('poker_clock_muted');
    if (saved !== null) {
      this.isMuted = saved === 'true';
    }
  }

  // Lazily get or create the Web Audio context.
  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }
    if (!this.audioContext) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.audioContext = new AudioCtx();
      }
    }
    // Resume audio context if the browser suspended it.
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume().catch(() => {
        // Browser may require user interaction first.
      });
    }
    return this.audioContext;
  }

  // Returns whether sounds are currently muted.
  public getMuted(): boolean {
    return this.isMuted;
  }

  // Toggle mute on or off and remember the setting.
  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    try {
      localStorage.setItem('poker_clock_muted', String(muted));
    } catch {
      // Ignore storage error.
    }
  }

  // Play a short tone at a specific frequency and duration.
  private playTone(freq: number, durationSeconds: number, type: OscillatorType = 'sine', gainMultiplier = 0.3): void {
    if (this.isMuted) {
      return;
    }

    const ctx = this.getContext();
    if (!ctx) {
      return;
    }

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Smooth attack and decay to prevent audio clicks.
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(gainMultiplier, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSeconds);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + durationSeconds);
    } catch {
      // Browser audio restriction safeguard.
    }
  }

  // Play a short warning beep (e.g. 60 seconds remaining).
  public playWarningAlert(): void {
    this.playTone(880, 0.25, 'triangle', 0.65); // High A note
  }

  // Play a clear, loud double chime when blinds advance to the next level.
  public playLevelAdvanceAlert(): void {
    if (this.isMuted) {
      return;
    }

    const ctx = this.getContext();
    if (!ctx) {
      return;
    }

    // Play first bell note (C5 - 523.25Hz) with strong volume and triangle harmonics.
    this.playTone(523.25, 0.45, 'triangle', 0.85);

    // Play second higher bell note (G5 - 783.99Hz) a fraction of a second later.
    setTimeout(() => {
      this.playTone(783.99, 0.75, 'triangle', 0.9);
    }, 200);
  }

  // Play a test chime for the settings dialog.
  public playTestSound(): void {
    this.playLevelAdvanceAlert();
  }
}

// Export singleton audio service.
export const audioService = new AudioService();
