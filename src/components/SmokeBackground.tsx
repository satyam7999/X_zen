"use client";

import React, { useEffect, useRef } from "react";

export default function SmokeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Smoke Particle class
    class SmokeParticle {
      x!: number;
      y!: number;
      size!: number;
      speedX!: number;
      speedY!: number;
      alpha!: number;
      maxLife!: number;
      life!: number;
      color!: string;

      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * width;
        this.y = init ? Math.random() * height : height + Math.random() * 200;
        this.size = Math.random() * 180 + 120; // Soft wide smoke
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = -(Math.random() * 0.4 + 0.1);
        this.alpha = Math.random() * 0.12 + 0.02; // ultra faint
        this.maxLife = Math.random() * 700 + 400;
        this.life = init ? Math.random() * this.maxLife : 0;
        this.color = "14, 14, 14"; // Charcoal dark
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life++;

        if (this.y < -this.size || this.life >= this.maxLife) {
          this.reset();
        }

        // Horizontal wrap
        if (this.x < -this.size) this.x = width + this.size;
        if (this.x > width + this.size) this.x = -this.size;
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.beginPath();

        let currentAlpha = this.alpha;
        if (this.life < 120) {
          currentAlpha = (this.life / 120) * this.alpha;
        } else if (this.life > this.maxLife - 120) {
          currentAlpha = ((this.maxLife - this.life) / 120) * this.alpha;
        }

        const gradient = c.createRadialGradient(
          this.x,
          this.y,
          0,
          this.x,
          this.y,
          this.size
        );
        gradient.addColorStop(0, `rgba(${this.color}, ${currentAlpha})`);
        gradient.addColorStop(0.6, `rgba(${this.color}, ${currentAlpha * 0.4})`);
        gradient.addColorStop(1, `rgba(${this.color}, 0)`);

        c.fillStyle = gradient;
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    // Glowing Gold Ember class (New immersive addition!)
    class EmberParticle {
      x!: number;
      y!: number;
      size!: number;
      speedX!: number;
      speedY!: number;
      alpha!: number;
      life!: number;
      maxLife!: number;
      wobble!: number;
      wobbleSpeed!: number;

      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * width;
        this.y = init ? Math.random() * height : height + Math.random() * 50;
        this.size = Math.random() * 3.5 + 1; // Small fiery flakes
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = -(Math.random() * 1.5 + 0.6); // float faster than smoke
        this.alpha = Math.random() * 0.65 + 0.2; // bright sparks
        this.maxLife = Math.random() * 250 + 150;
        this.life = init ? Math.random() * this.maxLife : 0;
        this.wobble = Math.random() * Math.PI;
        this.wobbleSpeed = Math.random() * 0.03 + 0.01;
      }

      update() {
        this.wobble += this.wobbleSpeed;
        this.x += this.speedX + Math.sin(this.wobble) * 0.25; // drift waving left/right
        this.y += this.speedY;
        this.life++;

        if (this.y < -this.size || this.life >= this.maxLife) {
          this.reset();
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.beginPath();

        let currentAlpha = this.alpha;
        if (this.life < 30) {
          currentAlpha = (this.life / 30) * this.alpha;
        } else if (this.life > this.maxLife - 50) {
          currentAlpha = ((this.maxLife - this.life) / 50) * this.alpha;
        }

        // Draw glowing golden core
        c.shadowBlur = Math.random() * 10 + 6;
        c.shadowColor = "rgba(255, 209, 0, 0.9)";
        c.fillStyle = `rgba(255, 209, 0, ${currentAlpha})`;
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    // Set up responsive particle counts
    const smokeCount = Math.min(Math.round(width / 40), 35);
    const emberCount = Math.min(Math.round(width / 18), 70);

    const smokeParticles: SmokeParticle[] = [];
    const emberParticles: EmberParticle[] = [];

    for (let i = 0; i < smokeCount; i++) {
      smokeParticles.push(new SmokeParticle());
    }

    for (let i = 0; i < emberCount; i++) {
      emberParticles.push(new EmberParticle());
    }

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep vignetted background base
      const backgroundGlow = ctx.createRadialGradient(
        width / 2,
        height / 2,
        width * 0.1,
        width / 2,
        height / 2,
        width * 0.9
      );
      backgroundGlow.addColorStop(0, "rgba(5, 5, 5, 0.02)");
      backgroundGlow.addColorStop(0.5, "rgba(10, 10, 10, 0.5)");
      backgroundGlow.addColorStop(1, "rgba(5, 5, 5, 0.98)");
      ctx.fillStyle = backgroundGlow;
      ctx.fillRect(0, 0, width, height);

      // Update & Draw Smoke
      smokeParticles.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      // Update & Draw Golden Embers
      emberParticles.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      // Faint HUD Crosshairs & Grid Lines
      ctx.strokeStyle = "rgba(255, 209, 0, 0.015)";
      ctx.lineWidth = 1;
      const gridSize = 140;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
