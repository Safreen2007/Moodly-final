// DriftGauge.jsx
import React, { useEffect, useRef } from 'react';
import { getDriftState } from './CognitiveDriftEngine';

export default function DriftGauge({ score, animated = true }) {
  const canvasRef = useRef(null);
  const state = getDriftState(score);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H * 0.62;
    const r = Math.min(W, H) * 0.38;

    ctx.clearRect(0, 0, W, H);

    // Draw arc track
    const startAngle = Math.PI * 0.75;
    const endAngle = Math.PI * 2.25;
    const totalArc = endAngle - startAngle;

    // Background arc
    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Colored gradient arc
    const fillAngle = startAngle + (totalArc * score / 100);
    const grad = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
    grad.addColorStop(0, '#00F5A0');
    grad.addColorStop(0.45, '#FFB800');
    grad.addColorStop(1, '#FF3D5A');

    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, fillAngle);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Tick marks
    for (let i = 0; i <= 10; i++) {
      const tickAngle = startAngle + (totalArc * i / 10);
      const inner = r - 20;
      const outer = r - 10;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(tickAngle) * inner, cy + Math.sin(tickAngle) * inner);
      ctx.lineTo(cx + Math.cos(tickAngle) * outer, cy + Math.sin(tickAngle) * outer);
      ctx.strokeStyle = 'rgba(255,255,255,0.2)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Needle
    const needleAngle = startAngle + (totalArc * score / 100);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(needleAngle);
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(r - 22, 0);
    ctx.strokeStyle = state.color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Center dot
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fillStyle = state.color;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#080C14';
    ctx.fill();

    // Score text
    ctx.font = `700 ${r * 0.55}px 'Space Mono', monospace`;
    ctx.fillStyle = state.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(score, cx, cy - r * 0.08);

    // Label
    ctx.font = `400 ${r * 0.14}px 'DM Sans', sans-serif`;
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillText('DRIFT SCORE', cx, cy + r * 0.18);

    // State label
    ctx.font = `700 ${r * 0.16}px 'Space Mono', monospace`;
    ctx.fillStyle = state.color;
    ctx.fillText(state.label, cx, cy + r * 0.38);

  }, [score, state]);

  return (
    <canvas
      ref={canvasRef}
      width={320}
      height={200}
      style={{ width: '100%', maxWidth: 320, display: 'block', margin: '0 auto' }}
    />
  );
}
