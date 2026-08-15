/**
 * High-Fidelity Procedural Web Audio Cinematic Soundtrack Engine
 * Crafts a 7-movement cinematic score synchronized with the exact narrative flow.
 */

class CinematicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private currentVolume: number = 0.85;
  private mediaDest: MediaStreamAudioDestinationNode | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private isCustomAudio: boolean = false;
  private timerId: number | null = null;
  private nextEventTime: number = 0;
  private currentPlaybackTime: number = 0;

  // Musical scales (Key of D Major / B Minor with nostalgic emotional chords)
  // D4, E4, F#4, G4, A4, B4, C#5, D5, E5, F#5, A5, B5, D6
  private noteFreqs: { [note: string]: number } = {
    'D2': 73.42, 'F#2': 92.50, 'G2': 98.00, 'A2': 110.00, 'B2': 123.47,
    'D3': 146.83, 'E3': 164.81, 'F#3': 185.00, 'G3': 196.00, 'A3': 220.00, 'B3': 246.94, 'C#4': 277.18,
    'D4': 293.66, 'E4': 329.63, 'F#4': 369.99, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88, 'C#5': 554.37,
    'D5': 587.33, 'E5': 659.25, 'F#5': 739.99, 'G5': 783.99, 'A5': 880.00, 'B5': 987.77, 'C#6': 1108.73,
    'D6': 1174.66, 'E6': 1318.51, 'F#6': 1479.98, 'A6': 1760.00
  };

  public init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.currentVolume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      this.mediaDest = this.ctx.createMediaStreamDestination();
      this.masterGain.connect(this.mediaDest);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getMediaStreamDestination(): MediaStreamAudioDestinationNode | null {
    this.init();
    return this.mediaDest;
  }

  public setVolume(val: number) {
    this.currentVolume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.currentVolume, this.ctx.currentTime, 0.05);
    }
    if (this.customAudio) {
      this.customAudio.volume = this.currentVolume;
    }
  }

  public setCustomAudio(url: string | null) {
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio.src = '';
      this.customAudio = null;
    }
    if (url) {
      this.isCustomAudio = true;
      this.customAudio = new Audio(url);
      this.customAudio.crossOrigin = 'anonymous';
      this.customAudio.volume = this.currentVolume;
      this.customAudio.loop = true;
      
      this.init();
      if (this.ctx && this.masterGain) {
        try {
          const source = this.ctx.createMediaElementSource(this.customAudio);
          source.connect(this.masterGain);
        } catch {
          // If already connected or CORS error, audio plays natively through element
        }
      }
    } else {
      this.isCustomAudio = false;
    }
  }

  public play(fromTime: number = 0) {
    this.init();
    this.isPlaying = true;
    this.currentPlaybackTime = fromTime;

    if (this.isCustomAudio && this.customAudio) {
      this.customAudio.currentTime = fromTime;
      this.customAudio.play().catch(() => {});
      return;
    }

    this.scheduleScoreLoop(fromTime);
  }

  public pause() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
    }
  }

  public seek(toTime: number) {
    this.currentPlaybackTime = toTime;
    if (this.customAudio) {
      this.customAudio.currentTime = toTime;
    }
    if (this.isPlaying) {
      if (this.timerId) {
        window.clearTimeout(this.timerId);
        this.timerId = null;
      }
      this.play(toTime);
    }
  }

  public stop() {
    this.pause();
    this.currentPlaybackTime = 0;
    if (this.customAudio) {
      this.customAudio.currentTime = 0;
    }
  }

  // Plays a rich layered piano note
  private playPianoNote(freq: number, time: number, duration: number = 2.0, velocity: number = 0.5) {
    if (!this.ctx || !this.masterGain) return;

    // Harmonic layer 1: Fundamental Sine / Soft Triangle
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const noteGain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 4, time);
    filter.frequency.exponentialRampToValueAtTime(Math.max(100, freq * 1.5), time + duration);

    noteGain.gain.setValueAtTime(0.0001, time);
    noteGain.gain.linearRampToValueAtTime(velocity * 0.35, time + 0.02);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + duration);
    osc2.stop(time + duration);
  }

  // Plays a crystal bell / celeste chime
  private playBellNote(freq: number, time: number, duration: number = 2.5, velocity: number = 0.4) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const oscHarmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    oscHarmonic.type = 'sine';
    oscHarmonic.frequency.setValueAtTime(freq * 2.756, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(velocity * 0.25, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    oscHarmonic.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    oscHarmonic.start(time);
    osc.stop(time + duration);
    oscHarmonic.stop(time + duration);
  }

  // Plays a warm lush violin/cello string chord
  private playStringPad(freqs: number[], time: number, duration: number = 4.0, velocity: number = 0.3) {
    if (!this.ctx || !this.masterGain) return;

    freqs.forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      const filter = this.ctx!.createBiquadFilter();
      const gain = this.ctx!.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f + (idx % 2 === 0 ? 0.3 : -0.3), time); // gentle chorus detune

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450 + (idx * 100), time);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(velocity * 0.15, time + 0.8);
      gain.gain.setValueAtTime(velocity * 0.15, time + duration - 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(time);
      osc.stop(time + duration);
    });
  }

  // Plays an uplifting cinematic sub-drum / heartbeat kick
  private playCinematicDrum(time: number, isBig: boolean = false) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(isBig ? 110 : 85, time);
    osc.frequency.exponentialRampToValueAtTime(25, time + 0.6);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(isBig ? 0.6 : 0.35, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.8);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + 0.85);
  }

  // Schedules procedural orchestral composition over time
  private scheduleScoreLoop(startTimeOffset: number) {
    if (!this.ctx || !this.isPlaying) return;

    const lookahead = 1.0; // schedule notes 1s in advance
    const currentCtxTime = this.ctx.currentTime;
    const songTime = this.currentPlaybackTime;

    // Movement 1: 0 - 15s (Invitation, Soft Piano & Gentle Bells)
    if (songTime >= 0 && songTime < 15) {
      const beat = Math.floor(songTime * 2);
      const chords = [
        ['D4', 'F#4', 'A4'],
        ['G3', 'B3', 'D4'],
        ['B3', 'D4', 'F#4'],
        ['A3', 'C#4', 'E4']
      ];
      const chordIdx = Math.floor((songTime / 3.75) % chords.length);
      const chord = chords[chordIdx];

      if (beat % 2 === 0) {
        const rootNote = chord[0];
        const midNote = chord[1];
        const hiNote = chord[2];
        this.playPianoNote(this.noteFreqs[rootNote] || 293.66, currentCtxTime, 2.5, 0.45);
        this.playPianoNote(this.noteFreqs[midNote] || 369.99, currentCtxTime + 0.2, 2.2, 0.35);
        this.playPianoNote(this.noteFreqs[hiNote] || 440.00, currentCtxTime + 0.4, 2.0, 0.4);

        if (songTime > 5 && beat % 4 === 0) {
          const bellNotes = ['D5', 'F#5', 'A5', 'D6'];
          const bell = bellNotes[Math.floor(Math.random() * bellNotes.length)];
          this.playBellNote(this.noteFreqs[bell], currentCtxTime + 0.5, 3.0, 0.35);
        }
      }
    }
    // Movement 2: 15 - 25s (Invitation Comes to Life, Magical harp & Strings Swell)
    else if (songTime >= 15 && songTime < 25) {
      const localTime = songTime - 15;
      const arpeggio = ['D4', 'F#4', 'A4', 'C#5', 'D5', 'F#5', 'A5', 'D6'];
      const note = arpeggio[Math.floor((localTime * 4) % arpeggio.length)];
      this.playBellNote(this.noteFreqs[note], currentCtxTime, 1.8, 0.3);
      this.playPianoNote(this.noteFreqs[note] * 0.5, currentCtxTime, 2.0, 0.35);

      if (Math.floor(localTime) % 4 === 0) {
        this.playStringPad([this.noteFreqs['D3'], this.noteFreqs['A3'], this.noteFreqs['F#4']], currentCtxTime, 4.0, 0.25);
      }
    }
    // Movement 3: 25 - 50s (Her Beautiful Memories, Warm Acoustic / Emotional Strings)
    else if (songTime >= 25 && songTime < 50) {
      const localTime = songTime - 25;
      const beat = Math.floor(localTime * 2);
      const chordProg = [
        ['D3', 'A3', 'F#4', 'A4'],
        ['G2', 'D3', 'B3', 'D4'],
        ['B2', 'F#3', 'D4', 'F#4'],
        ['A2', 'E3', 'C#4', 'E4']
      ];
      const cIdx = Math.floor((localTime / 6.25) % chordProg.length);
      const currentChord = chordProg[cIdx];

      if (beat % 2 === 0) {
        this.playPianoNote(this.noteFreqs[currentChord[0]], currentCtxTime, 3.0, 0.5);
        this.playPianoNote(this.noteFreqs[currentChord[2]], currentCtxTime + 0.25, 2.0, 0.4);
        this.playPianoNote(this.noteFreqs[currentChord[3]], currentCtxTime + 0.5, 2.0, 0.38);
      }

      if (beat % 8 === 0) {
        this.playStringPad([this.noteFreqs[currentChord[0]] * 2, this.noteFreqs[currentChord[1]], this.noteFreqs[currentChord[2]]], currentCtxTime, 4.0, 0.3);
      }
    }
    // Movement 4: 50 - 70s (The Sister Bond, Uplifting Piano & Percussion)
    else if (songTime >= 50 && songTime < 70) {
      const localTime = songTime - 50;
      const beat = Math.floor(localTime * 2.5); // faster pacing

      if (beat % 2 === 0) {
        const melodics = ['F#4', 'A4', 'B4', 'D5', 'E5', 'D5', 'A4'];
        const mNote = melodics[beat % melodics.length];
        this.playPianoNote(this.noteFreqs[mNote], currentCtxTime, 1.5, 0.48);
      }

      if (beat % 4 === 0) {
        this.playCinematicDrum(currentCtxTime, false);
      }

      if (beat % 8 === 0) {
        this.playStringPad([this.noteFreqs['G3'], this.noteFreqs['B3'], this.noteFreqs['D4'], this.noteFreqs['G4']], currentCtxTime, 3.2, 0.35);
      }
    }
    // Movement 5: 70 - 85s (Emotional Moment, Slow Solo Piano & Weeping Violin)
    else if (songTime >= 70 && songTime < 85) {
      const localTime = songTime - 70;
      const slowBeat = Math.floor(localTime * 1.2);

      if (slowBeat % 2 === 0) {
        const soloNotes = ['B3', 'D4', 'F#4', 'E4', 'D4', 'C#4', 'D4'];
        const sNote = soloNotes[slowBeat % soloNotes.length];
        this.playPianoNote(this.noteFreqs[sNote], currentCtxTime, 3.5, 0.55);
      }

      if (slowBeat % 6 === 0) {
        this.playStringPad([this.noteFreqs['B2'], this.noteFreqs['F#3'], this.noteFreqs['D4']], currentCtxTime, 5.0, 0.28);
      }
    }
    // Movement 6: 85 - 105s (Birthday Celebration, Grand Fanfare, Drums & Chimes)
    else if (songTime >= 85 && songTime < 105) {
      const localTime = songTime - 85;
      const festBeat = Math.floor(localTime * 3);

      // Driving cinematic heartbeat
      if (festBeat % 3 === 0) {
        this.playCinematicDrum(currentCtxTime, festBeat % 6 === 0);
      }

      // Fanfare bells & piano
      const celebrationArp = ['D5', 'F#5', 'A5', 'D6', 'A5', 'F#5', 'E5', 'D5'];
      const cNote = celebrationArp[festBeat % celebrationArp.length];
      this.playBellNote(this.noteFreqs[cNote], currentCtxTime, 1.4, 0.45);
      this.playPianoNote(this.noteFreqs[cNote] * 0.5, currentCtxTime, 1.6, 0.5);

      if (festBeat % 6 === 0) {
        this.playStringPad([this.noteFreqs['D3'], this.noteFreqs['A3'], this.noteFreqs['D4'], this.noteFreqs['F#4']], currentCtxTime, 2.5, 0.45);
      }
    }
    // Movement 7: 105 - 120s (Final Emotional Sign-off, Peaceful Resolving Piano)
    else if (songTime >= 105 && songTime <= 120) {
      const localTime = songTime - 105;
      const outroBeat = Math.floor(localTime * 1.5);

      if (outroBeat % 2 === 0) {
        const outroNotes = ['D4', 'F#4', 'A4', 'D5', 'F#5', 'D5', 'A4', 'D4'];
        const oNote = outroNotes[outroBeat % outroNotes.length];
        this.playPianoNote(this.noteFreqs[oNote], currentCtxTime, 3.0, 0.4);
        if (localTime < 10 && outroBeat % 4 === 0) {
          this.playBellNote(this.noteFreqs['D6'], currentCtxTime + 0.3, 3.5, 0.25);
        }
      }
    }

    // Advance timeline
    this.currentPlaybackTime += 0.25;
    if (this.currentPlaybackTime > 120) {
      this.currentPlaybackTime = 0; // loop
    }

    if (this.isPlaying) {
      this.timerId = window.setTimeout(() => {
        this.scheduleScoreLoop(this.currentPlaybackTime);
      }, 250);
    }
  }
}

export const audioEngine = new CinematicAudioEngine();
