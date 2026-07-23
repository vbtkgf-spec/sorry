/**
 * Web Audio API Sound Effects & Ambient Music Synthesizer
 * Provides soft ambient piano/chime notes, button pops, and celebration fanfare!
 */

class SoundController {
    constructor() {
        this.audioCtx = null;
        this.isPlayingAmbient = false;
        this.ambientInterval = null;
        this.isMuted = false;
    }

    init() {
        if (!this.audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioCtx = new AudioContext();
        }
        if (this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }
    }

    toggleAmbient() {
        this.init();
        if (this.isPlayingAmbient) {
            this.stopAmbient();
        } else {
            this.startAmbient();
        }
        return this.isPlayingAmbient;
    }

    startAmbient() {
        this.isPlayingAmbient = true;
        
        // Soft pentatonic scale for warm relaxing vibe: C4, D4, E4, G4, A4, C5, E5
        const frequencies = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 659.25];
        
        const playSoftNote = () => {
            if (!this.isPlayingAmbient || this.isMuted) return;
            const freq = frequencies[Math.floor(Math.random() * frequencies.length)];
            this.playTone(freq, 2.5, 'sine', 0.05);
        };

        // Play initial chord note
        playSoftNote();
        
        // Loop ambient notes periodically
        this.ambientInterval = setInterval(playSoftNote, 1800);
    }

    stopAmbient() {
        this.isPlayingAmbient = false;
        if (this.ambientInterval) {
            clearInterval(this.ambientInterval);
            this.ambientInterval = null;
        }
    }

    playTone(freq, duration = 0.5, type = 'sine', maxGain = 0.1) {
        if (this.isMuted || !this.audioCtx) return;
        
        try {
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

            // Envelope: Attack and soft Decay
            gain.gain.setValueAtTime(0, this.audioCtx.currentTime);
            gain.gain.linearRampToValueAtTime(maxGain, this.audioCtx.currentTime + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration);

            osc.connect(gain);
            gain.connect(this.audioCtx.destination);

            osc.start();
            osc.stop(this.audioCtx.currentTime + duration);
        } catch (e) {
            console.error("Audio play error:", e);
        }
    }

    // Playful button click / pop
    playPop() {
        this.init();
        this.playTone(523.25, 0.1, 'sine', 0.15);
    }

    // Chime sound for opening envelope
    playChime() {
        this.init();
        const notes = [523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, 0.8, 'sine', 0.12);
            }, idx * 120);
        });
    }

    // Dodging "No" button sound
    playDodgeSound() {
        this.init();
        this.playTone(349.23, 0.15, 'triangle', 0.1);
    }

    // Celebratory Fanfare when "Yes" is clicked
    playCelebration() {
        this.init();
        const melody = [
            { freq: 523.25, delay: 0 },
            { freq: 659.25, delay: 150 },
            { freq: 783.99, delay: 300 },
            { freq: 1046.50, delay: 450 },
            { freq: 1318.51, delay: 650 }
        ];

        melody.forEach(item => {
            setTimeout(() => {
                this.playTone(item.freq, 1.2, 'triangle', 0.2);
            }, item.delay);
        });
    }
}

// Global Sound Instance
window.soundCtrl = new SoundController();
