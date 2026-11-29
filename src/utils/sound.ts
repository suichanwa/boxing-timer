import { Audio, InterruptionModeAndroid, InterruptionModeIOS } from 'expo-av';

const BELL_ASSET = require('../../assets/sounds/dingdongsond.mp3');
const COUNTDOWN_ASSET = require('../../assets/sounds/last3seconds.wav');

class SoundManager {
  private bellSound: Audio.Sound | null = null;
  private countdownSound: Audio.Sound | null = null;
  private initialized = false;
  private loadingPromise: Promise<void> | null = null;

  async init(): Promise<void> {
    if (this.initialized && this.bellSound && this.countdownSound) return;
    if (this.loadingPromise) return this.loadingPromise;

    this.loadingPromise = (async () => {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          interruptionModeIOS: InterruptionModeIOS.MixWithOthers,
          interruptionModeAndroid: InterruptionModeAndroid.DuckOthers,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
        });

        const [bellResult, countdownResult] = await Promise.all([
          Audio.Sound.createAsync(BELL_ASSET, { shouldPlay: false, volume: 1.0 }),
          Audio.Sound.createAsync(COUNTDOWN_ASSET, { shouldPlay: false, volume: 1.0 }),
        ]);

        this.bellSound = bellResult.sound;
        this.countdownSound = countdownResult.sound;
        this.initialized = true;
      } catch (error) {
        this.initialized = false;
        console.warn('SoundManager init failed:', error);
      } finally {
        this.loadingPromise = null;
      }
    })();

    return this.loadingPromise;
  }

  private async safeStop(sound: Audio.Sound | null): Promise<void> {
    if (!sound) return;
    try {
      const status = await sound.getStatusAsync();
      if (status.isLoaded && status.isPlaying) {
        await sound.stopAsync();
      }
    } catch {
      // Ignore stop errors on already-stopped tracks
    }
  }

  async playBell(): Promise<void> {
    try {
      await this.init();
      // Stop 3-second countdown audio so the bell rings cleanly without overlap
      await this.safeStop(this.countdownSound);

      if (!this.bellSound) {
        const { sound } = await Audio.Sound.createAsync(BELL_ASSET, {
          shouldPlay: true,
          volume: 1.0,
        });
        this.bellSound = sound;
        return;
      }

      const status = await this.bellSound.getStatusAsync();
      if (status.isLoaded) {
        await this.bellSound.replayAsync();
      } else {
        const { sound } = await Audio.Sound.createAsync(BELL_ASSET, {
          shouldPlay: true,
          volume: 1.0,
        });
        this.bellSound = sound;
      }
    } catch (error) {
      console.warn('Failed to play bell sound:', error);
    }
  }

  async playLast3Seconds(): Promise<void> {
    try {
      await this.init();
      if (!this.countdownSound) {
        const { sound } = await Audio.Sound.createAsync(COUNTDOWN_ASSET, {
          shouldPlay: true,
          volume: 1.0,
        });
        this.countdownSound = sound;
        return;
      }

      const status = await this.countdownSound.getStatusAsync();
      if (status.isLoaded) {
        await this.countdownSound.replayAsync();
      } else {
        const { sound } = await Audio.Sound.createAsync(COUNTDOWN_ASSET, {
          shouldPlay: true,
          volume: 1.0,
        });
        this.countdownSound = sound;
      }
    } catch (error) {
      console.warn('Failed to play countdown sound:', error);
    }
  }

  async stopAll(): Promise<void> {
    await Promise.all([
      this.safeStop(this.bellSound),
      this.safeStop(this.countdownSound),
    ]);
  }

  async unload(): Promise<void> {
    try {
      if (this.bellSound) {
        await this.bellSound.unloadAsync();
        this.bellSound = null;
      }
      if (this.countdownSound) {
        await this.countdownSound.unloadAsync();
        this.countdownSound = null;
      }
      this.initialized = false;
    } catch (error) {
      console.warn('SoundManager unload failed:', error);
    }
  }
}

export const soundManager = new SoundManager();
