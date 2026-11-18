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

function MountainLandscape() {
  return (
    <svg viewBox="0 0 600 280" fill="none" focusable="false">
      <circle cx="370" cy="84" r="52" fill="currentColor" opacity=".25" />
      <path d="M0 249 112 160 172 204 290 49 414 213 480 160 600 250" fill="currentColor" opacity=".13" />
      <path d="m0 249 112-89 60 44L290 49l124 164 66-53 120 90M239 117l22 5 29-13 20 13 28-8M172 204l-31 45m273-36 25 36M268 145l-55 104m97-103 58 103" />
      <path d="M0 260c100-22 180 17 280-2s180-2 320 3M30 275c130-15 195 11 290-3s165-3 240 4" />
    </svg>
  );
}

function JapaneseWaves() {
  return (
    <svg viewBox="0 0 540 260" fill="none" focusable="false">
      {[0, 1, 2].map(row => [0, 1, 2, 3].map(column => (
        <g key={`${row}-${column}`} transform={`translate(${column * 160 + (row % 2) * 80 - 80} ${row * 80 + 70})`}>
          {[36, 48, 60, 72].map(radius => <path key={radius} d={`M${-radius} 0a${radius} ${radius} 0 0 1 ${radius * 2} 0`} />)}
        </g>
      )))}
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
      <div className="atmosphere-mountains"><MountainLandscape /></div>
      <div className="atmosphere-waves"><JapaneseWaves /></div>
      {variant === "stories" && <>
        <svg className="atmosphere-connecting-trail" viewBox="0 0 1200 12000" preserveAspectRatio="none" fill="none" focusable="false">
          <path className="atmosphere-river" d="M1020-100C1220 400 80 400 180 1100S1190 1600 1030 2300 80 2700 180 3500 1190 4000 1020 4700 80 5100 180 5900 1190 6300 1020 7100 80 7500 180 8300 1190 8700 1020 9500 80 9900 180 10700 1190 11300 1020 12100" />
          <path d="M1020-100C1220 400 80 400 180 1100S1190 1600 1030 2300 80 2700 180 3500 1190 4000 1020 4700 80 5100 180 5900 1190 6300 1020 7100 80 7500 180 8300 1190 8700 1020 9500 80 9900 180 10700 1190 11300 1020 12100" />
        </svg>
        <div className="atmosphere-mountains atmosphere-mountains--second"><MountainLandscape /></div>
        <div className="atmosphere-mountains atmosphere-mountains--third"><MountainLandscape /></div>
        <div className="atmosphere-waves atmosphere-waves--second"><JapaneseWaves /></div>
        <div className="atmosphere-waves atmosphere-waves--third"><JapaneseWaves /></div>
        <div className="atmosphere-contours atmosphere-contours--second"><Contours /></div>
        <Compass className="atmosphere-compass" strokeWidth={.65} />
        <div className="atmosphere-contours atmosphere-contours--third"><Contours /></div>
      </>}
    </div>
  );
}
