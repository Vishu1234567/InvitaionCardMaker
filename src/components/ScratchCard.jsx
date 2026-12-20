
import { useEffect, useRef, useState } from 'react';
import './ScratchCard.css';

function ScratchCard({ weddingDate, weddingTime }) {
  const canvasRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const isDrawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, '#d6b779');
    gradient.addColorStop(0.5, '#f3e1b4');
    gradient.addColorStop(1, '#b58d4e');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = '#493a25';
    ctx.font = '600 15px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText('✦ SCRATCH TO REVEAL ✦', rect.width / 2, rect.height / 2);

    ctx.font = '11px Arial';
    ctx.fillText('Discover our special day', rect.width / 2, rect.height / 2 + 25);
  }, []);

  const scratch = (event) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const rect = canvas.getBoundingClientRect();
    const touch = event.touches?.[0];
    const clientX = touch ? touch.clientX : event.clientX;
    const clientY = touch ? touch.clientY : event.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const ctx = canvas.getContext('2d');

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 100) transparent++;
    }

    if (transparent / (pixels.length / 4) > 0.4) {
      setRevealed(true);
    }
  };

  return (
    <section className="scratch-section">
      <p className="scratch-eyebrow">A LITTLE SURPRISE</p>
      <h2>Discover Our Special Day</h2>
      <p className="scratch-description">
        Scratch the golden card to reveal our wedding date and time.
      </p>

      <div className={`scratch-card ${revealed ? 'is-revealed' : ''}`}>
        <div className="scratch-hidden-content">
          <span className="scratch-star">✦</span>

          <h3>
            {new Date(`${weddingDate}T00:00:00`).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </h3>

          <p>
            {new Date(`${weddingDate}T00:00:00`).toLocaleDateString('en-GB', {
              weekday: 'long'
            })}
          </p>

          <h3>{weddingTime}</h3>
          <small>THE WEDDING DAY</small>
        </div>

        {!revealed && (
          <canvas
            ref={canvasRef}
            className="scratch-canvas"
            onMouseDown={(event) => {
              isDrawing.current = true;
              scratch(event);
            }}
            onMouseMove={(event) => {
              if (isDrawing.current) scratch(event);
            }}
            onMouseUp={() => {
              isDrawing.current = false;
            }}
            onMouseLeave={() => {
              isDrawing.current = false;
            }}
            onTouchStart={(event) => {
              isDrawing.current = true;
              scratch(event);
            }}
            onTouchMove={scratch}
            onTouchEnd={() => {
              isDrawing.current = false;
            }}
          />
        )}
      </div>
    </section>
  );
}

export default ScratchCard;
