import { Audio } from 'expo-av';

class SoundManager {
  private bellSound: Audio.Sound | null = null;
  private countdownSound: Audio.Sound | null = null;
  private initialized = false;
  private loadingPromise: Promise<void> | null = null;

  async init(): Promise<void> {
    if (this.initialized) return;
    if (this.loadingPromise) return this.loadingPromise;

    this.loadingPromise = (async () => {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
        });

        const [bellResult, countdownResult] = await Promise.all([
          Audio.Sound.createAsync(require('../../assets/sounds/dingdongsond.mp3')),
          Audio.Sound.createAsync(require('../../assets/sounds/last3seconds.wav')),
        ]);

        this.bellSound = bellResult.sound;
        this.countdownSound = countdownResult.sound;
        this.initialized = true;
      } catch (error) {
        console.warn('SoundManager init failed:', error);
      } finally {
        this.loadingPromise = null;
      }
    })();

    return this.loadingPromise;
  }

  async playBell(): Promise<void> {
    try {
      await this.init();
      if (this.bellSound) {
        await this.bellSound.setPositionAsync(0);
        await this.bellSound.playAsync();
      }
    } catch (error) {
      console.warn('Failed to play bell sound:', error);
    }
  }

  async playLast3Seconds(): Promise<void> {
    try {
      await this.init();
      if (this.countdownSound) {
        await this.countdownSound.setPositionAsync(0);
        await this.countdownSound.playAsync();
      }
    } catch (error) {
      console.warn('Failed to play countdown sound:', error);
    }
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
