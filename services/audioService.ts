
export class AudioService {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private dataArray: Uint8Array | null = null;
  private stream: MediaStream | null = null;
  private isListening: boolean = false;

  async startListening(): Promise<boolean> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = this.audioContext.createMediaStreamSource(this.stream);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      
      const bufferLength = this.analyser.frequencyBinCount;
      this.dataArray = new Uint8Array(bufferLength);
      
      source.connect(this.analyser);
      this.isListening = true;
      return true;
    } catch (err) {
      console.error("Error accessing microphone:", err);
      return false;
    }
  }

  stopListening() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
    }
    if (this.audioContext) {
      this.audioContext.close();
    }
    this.isListening = false;
  }

  getVolume(): number {
    if (!this.analyser || !this.dataArray || !this.isListening) return 0;
    
    this.analyser.getByteFrequencyData(this.dataArray);
    
    // Blowing usually has high energy in low frequencies
    // But for a simple "blow" detection, overall volume works well
    let sum = 0;
    for (let i = 0; i < this.dataArray.length; i++) {
      sum += this.dataArray[i];
    }
    return sum / this.dataArray.length;
  }

  checkBlowing(): boolean {
    const volume = this.getVolume();
    // Threshold for "blowing" - might need tuning
    return volume > 65; 
  }
}

export const audioService = new AudioService();
