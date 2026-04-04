import { Button } from "@/components/ui/button";
import { ArrowRight, Dot, FlipHorizontal, X } from "lucide-react";
import { useRef, useState } from "react";

type EventDot = { id: string; x: number; y: number; color: string };
type VectorLine = {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

type Mode = "place" | "vector";

function getSVGCoords(
  svg: SVGSVGElement,
  clientX: number,
  clientY: number,
  flipped: boolean,
) {
  const rect = svg.getBoundingClientRect();
  const scaleX = 120 / rect.width;
  const scaleY = 80 / rect.height;

  let x = Math.round((clientX - rect.left) * scaleX * 10) / 10;
  let y = Math.round((clientY - rect.top) * scaleY * 10) / 10;

  // If flipped, reverse the coordinates back to original space
  if (flipped) {
    x = 120 - x;
    y = 80 - y;
  }

  return { x, y };
}

export default function PitchMap() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [mode, setMode] = useState<Mode>("place");
  const [coords, setCoords] = useState("—");
  const [pending, setPending] = useState<{ x: number; y: number } | null>(null);
  const [vectorStart, setVectorStart] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [events, setEvents] = useState<EventDot[]>([]);
  const [vectors, setVectors] = useState<VectorLine[]>([]);
  const [flipped, setFlipped] = useState(false);

  const addEventDot = (x: number, y: number, color: string) => {
    setEvents((current) => [
      ...current,
      { id: `${Date.now()}-${Math.random()}`, x, y, color },
    ]);
  };

  const addVector = (x1: number, y1: number, x2: number, y2: number) => {
    setVectors((current) => [
      ...current,
      { id: `${Date.now()}-${Math.random()}`, x1, y1, x2, y2 },
    ]);
  };

  const handleMouseMove = (event: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;

    const { x, y } = getSVGCoords(svg, event.clientX, event.clientY, flipped);
    setCoords(`x: ${x} · y: ${y}`);

    if (mode === "vector" && vectorStart) {
      setPending({ x, y });
    } else {
      setPending(null);
    }
  };

  const handleMouseLeave = () => {
    setCoords("—");
    setPending(null);
  };

  const handleClick = (event: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;

    const { x, y } = getSVGCoords(svg, event.clientX, event.clientY, flipped);
    if (x < 5 || x > 115 || y < 5 || y > 75) return;

    if (mode === "place") {
      addEventDot(x, y, "#4a9eff");
    }

    if (mode === "vector") {
      if (!vectorStart) {
        setVectorStart({ x, y });
        addEventDot(x, y, "#e8c840");
        setCoords(`start: ${x} · ${y} — click end`);
      } else {
        addVector(vectorStart.x, vectorStart.y, x, y);
        setVectorStart(null);
        setPending(null);
      }
    }
  };

  const handleClear = () => {
    setEvents([]);
    setVectors([]);
    setVectorStart(null);
    setPending(null);
    setCoords("—");
  };

  return (
    <div className="bg-primary flex gap-4 rounded-xl p-4">
      <div className="min-w-0 flex-1 cursor-crosshair">
        <svg
          ref={svgRef}
          id="pitch"
          className="block h-auto w-full rounded-lg border border-white/25"
          viewBox="0 0 120 80"
          xmlns="http://www.w3.org/2000/svg"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
        >
          <defs>
            <pattern
              id="grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="#fff"
                strokeWidth="0.3"
              />
            </pattern>
            <marker
              id="arrow"
              markerWidth="8"
              markerHeight="8"
              refX="4"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="#e8c840" opacity="1" />
            </marker>
          </defs>

          <g
            transform={flipped ? "scale(-1,-1) translate(-120,-80)" : undefined}
          >
            <rect width="120" height="80" fill="#1a1f24" />
            <rect width="120" height="80" fill="url(#grid)" />

            <rect
              x="5"
              y="5"
              width="110"
              height="70"
              fill="none"
              stroke="#fff"
              strokeWidth="0.6"
            />
            <line
              x1="60"
              y1="5"
              x2="60"
              y2="75"
              stroke="#fff"
              strokeWidth="0.6"
            />
            <circle
              cx="60"
              cy="40"
              r="9.15"
              fill="none"
              stroke="#fff"
              strokeWidth="0.6"
            />
            <circle cx="60" cy="40" r="0.5" fill="#fff" />

            <rect
              x="5"
              y="24.4"
              width="16.5"
              height="31.2"
              fill="none"
              stroke="#fff"
              strokeWidth="0.6"
            />
            <rect
              x="5"
              y="30"
              width="5.5"
              height="20"
              fill="none"
              stroke="#fff"
              strokeWidth="0.6"
            />
            <circle cx="11" cy="40" r="0.6" fill="#fff" />
            <path
              d="M 10.5 31.2 A 9.15 9.15 0 0 1 10.5 48.8"
              fill="none"
              stroke="#fff"
              strokeWidth="0.6"
            />

            <rect
              x="98.5"
              y="24.4"
              width="16.5"
              height="31.2"
              fill="none"
              stroke="#fff"
              strokeWidth="0.6"
            />
            <rect
              x="109"
              y="30"
              width="5.5"
              height="20"
              fill="none"
              stroke="#fff"
              strokeWidth="0.6"
            />
            <circle cx="109" cy="40" r="0.6" fill="#fff" />
            <path
              d="M 109.5 31.2 A 9.15 9.15 0 0 0 109.5 48.8"
              fill="none"
              stroke="#fff"
              strokeWidth="0.6"
            />

            <text
              x="27"
              y="42"
              fontSize="5"
              fill="#e8c840"
              fontStyle="italic"
              fontWeight="bold"
              fontFamily="serif"
              textAnchor="middle"
            >
              I
            </text>
            <text
              x="93"
              y="42"
              fontSize="5"
              fill="#e8c840"
              fontStyle="italic"
              fontWeight="bold"
              fontFamily="serif"
              textAnchor="middle"
            >
              II
            </text>

            {events.map((eventDot) => (
              <g key={eventDot.id} className="event-dot">
                <circle
                  cx={eventDot.x}
                  cy={eventDot.y}
                  r="2"
                  fill={eventDot.color}
                  stroke="#fff"
                  strokeWidth="0.3"
                  opacity="0.9"
                />
              </g>
            ))}

            {vectors.map((vector) => (
              <line
                key={vector.id}
                x1={vector.x1}
                y1={vector.y1}
                x2={vector.x2}
                y2={vector.y2}
                stroke="#e8c840"
                strokeWidth="0.6"
                markerEnd="url(#arrow)"
                opacity="0.85"
              />
            ))}

            {pending ? (
              <circle
                id="pending-dot"
                cx={pending.x}
                cy={pending.y}
                r="2"
                fill="#e8c840"
                opacity="0.5"
                stroke="#fff"
                strokeWidth="0.3"
              />
            ) : (
              <circle
                id="pending-dot"
                cx={-10}
                cy={-10}
                r="2"
                fill="#e8c840"
                opacity="0.5"
                stroke="#fff"
                strokeWidth="0.3"
              />
            )}
          </g>
        </svg>

        <div className="mt-3 text-center text-[11px] tracking-[0.05em] text-slate-500">
          coords: <span className="text-[#e8c840]">{coords}</span>
        </div>
      </div>

      <div className="flex w-full flex-row gap-2 lg:w-auto lg:flex-col lg:justify-between">
        <Button
          type="button"
          className={`flex h-9 w-9 items-center justify-center rounded-lg border border-[#333] bg-[#23282e] text-[#aaa] transition hover:border-[#555] hover:bg-[#2e343c] ${
            mode === "place" ? "border-[#e8c840] bg-[#e8c840] text-black" : ""
          }`}
          title="Place event"
          onClick={() => {
            setMode("place");
            setVectorStart(null);
            setPending(null);
          }}
        >
          <Dot />
        </Button>
        <button
          type="button"
          className={`flex h-9 w-9 items-center justify-center rounded-lg border border-[#333] bg-[#23282e] text-[#aaa] transition hover:border-[#555] hover:bg-[#2e343c] ${
            mode === "vector" ? "border-[#e8c840] bg-[#e8c840] text-black" : ""
          }`}
          title="Pass vector"
          onClick={() => setMode("vector")}
        >
          <ArrowRight />
        </button>
        <button
          type="button"
          className={`mt-auto flex h-9 w-9 items-center justify-center rounded-lg border border-[#333] bg-[#23282e] text-[#aaa] transition hover:border-[#555] hover:bg-[#2e343c] ${
            flipped ? "border-[#e8c840] bg-[#e8c840] text-black" : ""
          }`}
          title="Flip view"
          onClick={() => setFlipped(!flipped)}
        >
          <FlipHorizontal />
        </button>
        <button
          type="button"
          className="mt-auto flex h-9 w-9 items-center justify-center rounded-lg border border-[#c02020] bg-[#8b2020] text-[#ff6060] transition hover:border-[#ff6060] hover:bg-[#a83232]"
          title="Clear all"
          onClick={handleClear}
        >
          <X />
        </button>
      </div>
    </div>
  );
}
