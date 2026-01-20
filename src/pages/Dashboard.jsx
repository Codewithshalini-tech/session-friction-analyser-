import { useEffect, useRef, useState } from "react";

export default function Dashboard() {
  const [score, setScore] = useState(0);
  const [rageClicks, setRageClicks] = useState(0);
  const [tracking, setTracking] = useState(false);

  const clickCountRef = useRef(0);
  const lastClickRef = useRef(Date.now());
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);

  // Initialize canvas when tracking starts
  useEffect(() => {
    if (tracking && canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      ctxRef.current = canvas.getContext("2d");
    }
  }, [tracking]);

  const drawHeatPoint = (x, y) => {
    const ctx = ctxRef.current;
    if (!ctx) return;

    const radius = 20;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, "rgba(255,0,0,0.8)");
    gradient.addColorStop(1, "rgba(255,0,0,0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const handleClick = (e) => {
    if (!tracking) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const now = Date.now();
    if (now - lastClickRef.current < 2000) {
      clickCountRef.current += 1;
    } else {
      clickCountRef.current = 1;
    }
    lastClickRef.current = now;

    drawHeatPoint(x, y);

    if (clickCountRef.current >= 6) {
      setRageClicks((prev) => prev + 1);
      setScore((prev) => prev + 5);
      clickCountRef.current = 0;
    }
  };

  return (
    <div className="p-4 border rounded shadow m-4">
      <h1 className="text-xl font-bold mb-2">Friction Score: {score}</h1>
      <h2 className="text-lg mb-4">Rage Clicks: {rageClicks}</h2>

      {!tracking ? (
        <button
          onClick={() => setTracking(true)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
        >
          Explore Sessions
        </button>
      ) : (
        <div
          onClick={handleClick}
          className="relative w-full h-64 border rounded cursor-pointer bg-gray-100"
        >
          <canvas
            ref={canvasRef}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          />
          <p className="absolute top-2 left-2 text-gray-700">
            Click inside this box to generate heatmap!
          </p>
        </div>
      )}
    </div>
  );
}
