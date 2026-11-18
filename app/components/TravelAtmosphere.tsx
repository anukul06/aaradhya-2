import { Cloud, Compass, Plane } from "lucide-react";

function Contours() {
  return (
    <svg viewBox="0 0 640 640" fill="none" focusable="false">
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d="M690 45C480-30 475 170 310 185S45 285 130 410s245 20 300 130 180 110 260 35" transform={`translate(${i * 11 - 30} ${i * 14 - 40})`} />
      ))}
    </svg>
  );
}

export default function TravelAtmosphere({ variant = "intro" }: { variant?: "intro" | "stories" }) {
  return (
    <div className={`travel-atmosphere travel-atmosphere--${variant}`} aria-hidden="true">
      <div className="atmosphere-contours"><Contours /></div>
      <div className="atmosphere-flight">
        <svg className="atmosphere-route" viewBox="0 0 300 260" fill="none" focusable="false">
          <path d="M-20 245C130 250 210 160 135 135S40 210 150 180 210 85 275 50" />
        </svg>
        <Plane className="atmosphere-plane" strokeWidth={1} />
      </div>
      <Cloud className="atmosphere-cloud" strokeWidth={.7} />
      {variant === "stories" && <>
        <div className="atmosphere-contours atmosphere-contours--second"><Contours /></div>
        <Compass className="atmosphere-compass" strokeWidth={.65} />
        <div className="atmosphere-contours atmosphere-contours--third"><Contours /></div>
      </>}
    </div>
  );
}
