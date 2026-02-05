export class StarField {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.count = 8; // Low count (eye-friendly)

        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());

        for (let i = 0; i < this.count; i++) {
            this.stars.push(this.createStar());
        }

        this.animate();
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    createStar(reset = false) {
        const x = Math.random() * this.width;
        const y = reset ? -20 : Math.random() * this.height;

        return {
            x: x,
            y: y,
            size: Math.random() * 1.5 + 0.5, // Small dots
            speed: Math.random() * 0.3 + 0.1, // Very slow float
            opacity: Math.random() * 0.5 + 0.2, // Soft glow
            pulseSpeed: Math.random() * 0.02 + 0.005,
            pulseOffset: Math.random() * Math.PI * 2
        };
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        this.stars.forEach((star, i) => {
            // Move gently down
            star.y += star.speed;

            // Soft Pulse
            const pulse = Math.sin(Date.now() * 0.001 * star.pulseSpeed + star.pulseOffset);
            const currentOpacity = star.opacity + (pulse * 0.1);

            // Draw Soft Glow Dot
            this.ctx.beginPath();
            const gradient = this.ctx.createRadialGradient(
                star.x, star.y, 0,
                star.x, star.y, star.size * 4
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${currentOpacity})`);
            gradient.addColorStop(0.4, `rgba(255, 255, 255, ${currentOpacity * 0.3})`);
            gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);

            this.ctx.fillStyle = gradient;
            this.ctx.arc(star.x, star.y, star.size * 4, 0, Math.PI * 2);
            this.ctx.fill();

            // Core solid center (very small)
            this.ctx.beginPath();
            this.ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity + 0.2})`;
            this.ctx.arc(star.x, star.y, star.size * 0.5, 0, Math.PI * 2);
            this.ctx.fill();

            // Respawn
            if (star.y > this.height + 20) {
                this.stars[i] = this.createStar(true);
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}
