interface Copo {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  color: string;
  soloDesktop?: boolean;
}

const COPOS: Copo[] = [
  { left: "4%", size: 4, duration: "13s", delay: "-2s", opacity: 0.55, color: "#67e8f9" },
  { left: "11%", size: 3, duration: "16s", delay: "-7s", opacity: 0.4, color: "#fbbf24", soloDesktop: true },
  { left: "18%", size: 5, duration: "14s", delay: "-4s", opacity: 0.45, color: "#e0f2fe" },
  { left: "26%", size: 3, duration: "18s", delay: "-11s", opacity: 0.4, color: "#67e8f9", soloDesktop: true },
  { left: "34%", size: 4, duration: "15s", delay: "-1s", opacity: 0.45, color: "#fbbf24" },
  { left: "42%", size: 3, duration: "19s", delay: "-9s", opacity: 0.35, color: "#e0f2fe", soloDesktop: true },
  { left: "50%", size: 5, duration: "13.5s", delay: "-6s", opacity: 0.5, color: "#67e8f9" },
  { left: "58%", size: 3, duration: "17s", delay: "-3s", opacity: 0.4, color: "#fbbf24", soloDesktop: true },
  { left: "65%", size: 4, duration: "14.5s", delay: "-10s", opacity: 0.45, color: "#e0f2fe" },
  { left: "73%", size: 3, duration: "16.5s", delay: "-5s", opacity: 0.4, color: "#67e8f9", soloDesktop: true },
  { left: "81%", size: 5, duration: "12.5s", delay: "-8s", opacity: 0.45, color: "#fbbf24" },
  { left: "88%", size: 3, duration: "18.5s", delay: "-12s", opacity: 0.35, color: "#e0f2fe", soloDesktop: true },
  { left: "94%", size: 4, duration: "15.5s", delay: "-3.5s", opacity: 0.45, color: "#67e8f9" },
  { left: "14%", size: 3, duration: "20s", delay: "-14s", opacity: 0.35, color: "#fbbf24", soloDesktop: true },
  { left: "47%", size: 4, duration: "17.5s", delay: "-13s", opacity: 0.4, color: "#e0f2fe" },
  { left: "69%", size: 3, duration: "19.5s", delay: "-6.5s", opacity: 0.35, color: "#67e8f9" },
  { left: "84%", size: 4, duration: "14s", delay: "-1.5s", opacity: 0.4, color: "#fbbf24", soloDesktop: true },
  { left: "97%", size: 3, duration: "16s", delay: "-9.5s", opacity: 0.4, color: "#e0f2fe" },
];

export default function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="snow-container pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {COPOS.map((copo, idx) => (
        <span
          key={idx}
          className={`snowflake ${copo.soloDesktop ? "hidden sm:block" : ""}`}
          style={{
            left: copo.left,
            width: `${copo.size}px`,
            height: `${copo.size}px`,
            opacity: copo.opacity,
            backgroundColor: copo.color,
            animationDuration: copo.duration,
            animationDelay: copo.delay,
          }}
        />
      ))}
    </div>
  );
}
