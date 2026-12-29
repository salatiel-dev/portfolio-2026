import { CONFIG } from '../config.js';
import { getElementById } from '../utils/dom.js';

class Particle {
  constructor(canvas) {
    this.canvas = canvas;
    this.reset();
  }

  reset() {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.size = Math.random() * CONFIG.PARTICLE_SIZE_RANGE + CONFIG.PARTICLE_SIZE_MIN;
    this.speedX = (Math.random() - 0.5) * CONFIG.PARTICLE_SPEED_RANGE;
    this.speedY = (Math.random() - 0.5) * CONFIG.PARTICLE_SPEED_RANGE;
    this.opacity = Math.random() * CONFIG.PARTICLE_OPACITY_RANGE + CONFIG.PARTICLE_OPACITY_MIN;
    this.life = Math.random() * CONFIG.PARTICLE_LIFE_RANGE + CONFIG.PARTICLE_LIFE_MIN;
    this.maxLife = this.life;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life--;

    const isOutOfBounds =
      this.life <= 0 ||
      this.x < 0 ||
      this.x > this.canvas.width ||
      this.y < 0 ||
      this.y > this.canvas.height;

    if (isOutOfBounds) {
      this.reset();
    }
  }

  draw(context) {
    context.save();
    context.globalAlpha = this.opacity * (this.life / this.maxLife);
    context.fillStyle = CONFIG.COLORS.PRIMARY;
    context.beginPath();
    context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
}

export function initParticles() {
  if (window.matchMedia('(max-width: 768px), (prefers-reduced-motion: reduce)').matches) return;

  const canvas = getElementById('particles-canvas');
  if (!canvas) return;

  const context = canvas.getContext('2d');
  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const particles = Array.from({ length: CONFIG.PARTICLE_COUNT }, () => new Particle(canvas));

  const animate = () => {
    context.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => {
      particle.update();
      particle.draw(context);
    });
    drawConnections(context, particles);
    requestAnimationFrame(animate);
  };

  animate();
}

function drawConnections(context, particles) {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      drawConnection(context, particles[i], particles[j]);
    }
  }
}

function drawConnection(context, from, to) {
  const distance = Math.hypot(from.x - to.x, from.y - to.y);
  if (distance >= CONFIG.PARTICLE_CONNECTION_DISTANCE) return;

  context.save();
  context.globalAlpha = 0.03 * (1 - distance / CONFIG.PARTICLE_CONNECTION_DISTANCE);
  context.strokeStyle = CONFIG.COLORS.CONNECTION;
  context.lineWidth = 0.5;
  context.beginPath();
  context.moveTo(from.x, from.y);
  context.lineTo(to.x, to.y);
  context.stroke();
  context.restore();
}
