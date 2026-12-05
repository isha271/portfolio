class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(val: boolean): void {
    this.enabled = val;
    if (val) {
      this.ensureContext();
      this.playChord([523.25, 659.25, 783.99], 0.18);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playTone(freq: number, duration = 0.14, gainLevel = 0.04): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playStopChime(index: number): void {
    const pentatonic = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0, 987.77];
    const freq = pentatonic[Math.abs(index) % pentatonic.length];
    this.playTone(freq, 0.22, 0.045);
  }

  public playChord(freqs: number[], duration = 0.25): void {
    if (!this.enabled) return;
    freqs.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, duration, 0.028), idx * 45);
    });
  }
}

export const soundEngine = new SoundEngine();
