/**
 * Background Canvas Animations & Confetti System
 */

class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.confetti = [];
        this.resize();

        window.addEventListener('resize', () => this.resize());
        this.createParticles(45);
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles(count) {
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 14 + 6,
                speedY: Math.random() * 0.8 + 0.3,
                speedX: (Math.random() - 0.5) * 0.4,
                opacity: Math.random() * 0.6 + 0.2,
                type: Math.random() > 0.4 ? 'heart' : 'sparkle'
            });
        }
    }

    drawHeart(x, y, size, opacity) {
        this.ctx.save();
        this.ctx.globalAlpha = opacity;
        this.ctx.fillStyle = '#ff4d6d';
        this.ctx.beginPath();
        const topCurveHeight = size * 0.3;
        this.ctx.moveTo(x, y + topCurveHeight);
        // top left curve
        this.ctx.bezierCurveTo(
            x, y, 
            x - size / 2, y, 
            x - size / 2, y + topCurveHeight
        );
        // bottom left curve
        this.ctx.bezierCurveTo(
            x - size / 2, y + (size + topCurveHeight) / 2, 
            x, y + (size + topCurveHeight) / 1.4, 
            x, y + size
        );
        // bottom right curve
        this.ctx.bezierCurveTo(
            x, y + (size + topCurveHeight) / 1.4, 
            x + size / 2, y + (size + topCurveHeight) / 2, 
            x + size / 2, y + topCurveHeight
        );
        // top right curve
        this.ctx.bezierCurveTo(
            x + size / 2, y, 
            x, y, 
            x, y + topCurveHeight
        );
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.restore();
    }

    drawSparkle(x, y, size, opacity) {
        this.ctx.save();
        this.ctx.globalAlpha = opacity;
        this.ctx.fillStyle = '#ffd166';
        this.ctx.beginPath();
        this.ctx.arc(x, y, size / 3, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
    }

    triggerConfetti() {
        const colors = ['#ff4d6d', '#ff8fa3', '#ffd166', '#2ec4b6', '#a06cd5', '#ffffff'];
        for (let i = 0; i < 150; i++) {
            this.confetti.push({
                x: this.canvas.width / 2,
                y: this.canvas.height / 2,
                vx: (Math.random() - 0.5) * 16,
                vy: (Math.random() - 0.8) * 16,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 10,
                opacity: 1
            });
        }
    }

    animate() {
        if (document.hidden) {
            requestAnimationFrame(() => this.animate());
            return;
        }

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Update & Draw Background Particles
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            p.y -= p.speedY;
            p.x += p.speedX;

            if (p.y < -20) {
                p.y = this.canvas.height + 20;
                p.x = Math.random() * this.canvas.width;
            }

            this.ctx.globalAlpha = p.opacity;
            if (p.type === 'heart') {
                this.ctx.fillStyle = '#ff4d6d';
                this.ctx.font = `${p.size}px sans-serif`;
                this.ctx.fillText('💖', p.x, p.y);
            } else {
                this.ctx.fillStyle = '#ffd166';
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size / 3, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }

        // Update & Draw Confetti Particles
        for (let i = this.confetti.length - 1; i >= 0; i--) {
            const c = this.confetti[i];
            c.x += c.vx;
            c.y += c.vy;
            c.vy += 0.3; // Gravity
            c.opacity -= 0.012;

            if (c.opacity <= 0) {
                this.confetti.splice(i, 1);
                continue;
            }

            this.ctx.globalAlpha = c.opacity;
            this.ctx.fillStyle = c.color;
            this.ctx.fillRect(c.x, c.y, c.size, c.size);
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Global Animation System Instance
window.particleSystem = new ParticleSystem('bgCanvas');
