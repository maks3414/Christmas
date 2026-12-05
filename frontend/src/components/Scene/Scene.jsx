import Snowfall from '../Snowfall/Snowfall';
import './Scene.css';

const DEER_OFFSETS = [
  { x: 142, y: 26, phase: 0.45 },
  { x: 142, y: 38, phase: 0.52 },
  { x: 180, y: 24, phase: 0.36 },
  { x: 180, y: 36, phase: 0.42 },
  { x: 218, y: 22, phase: 0.27 },
  { x: 218, y: 34, phase: 0.33 },
  { x: 256, y: 20, phase: 0.18 },
  { x: 256, y: 32, phase: 0.24 },
  { x: 294, y: 18, phase: 0.09 },
  { x: 294, y: 30, phase: 0.15 },
  { x: 336, y: 23, leader: true, phase: 0 }, // 11-й олень-вожак задаёт волну
];

export default function Scene() {
  return (
    <div className="santa-scene" aria-hidden="true">
      <div className="sky-bg">
        <div className="sky-stars" />
        <div className="waning-crescent" />
      </div>

      {/* Санта с 11 оленями: горизонтальный полёт + волновое покачивание */}
      <div className="sleigh-lane">
        <div className="sleigh-wave-wrap">
          <svg
            className="sleigh-svg"
            width="380"
            height="66"
            viewBox="0 0 380 66"
            fill="none"
          >
        
            {/* Упряжь */}
            <path
              d="M88 35 Q205 27 340 25"
              stroke="#fff7e0"
              strokeWidth="1.6"
              strokeDasharray="3 1.5"
            />

            {/* Сани (слегка запаздывают по волне относительно оленей) */}
            <g className="bob-item" style={{ '--delay': '-0.65s' }}>
              <path
                d="M14 45 H74 C82 45 88 39 88 32 H83 C83 37 79 40 73 40 H20 C15 40 11 36 11 32 H7 C7 39 10 45 14 45 Z"
                fill="#fff7e0"
                stroke="#3b1d0e"
                strokeWidth="1.2"
              />
              <path
                d="M18 39 L22 24 H43 L49 29 H72 L76 39 Z"
                fill="#fff7e0"
                stroke="#3b1d0e"
                strokeWidth="1.2"
              />
              <circle cx="32" cy="21" r="5.5" fill="#fff7e0" stroke="#3b1d0e" strokeWidth="1.1" />
              <circle cx="51" cy="19" r="5" fill="#fff7e0" stroke="#3b1d0e" strokeWidth="1.1" />
              <path
                d="M44 29 C44 22 58 22 58 29 Z"
                fill="#fff7e0"
                stroke="#3b1d0e"
                strokeWidth="1.1"
              />
            </g>

            {/* 11 оленей с волной по очереди */}
            {DEER_OFFSETS.map((d, i) => (
              <g
                key={i}
                className="bob-item"
                style={{ '--delay': `${-d.phase}s` }}
              >
                <g transform={`translate(${d.x}, ${d.y})`}>
                  <ellipse
                    cx="0"
                    cy="0"
                    rx="7.5"
                    ry="3.5"
                    fill="#fff7e0"
                    stroke="#3b1d0e"
                    strokeWidth="1"
                  />
                  <path
                    d="M-4.5 2 L-7.5 7.5 M-1.5 3 L-2.5 7.5 M4 3 L5.5 7.5 M5.5 2 L8.5 6.5"
                    stroke="#fff7e0"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M5.5 -1 L10.5 -5.5 L13.5 -4.5 L10.5 -2 Z"
                    fill="#fff7e0"
                    stroke="#3b1d0e"
                    strokeWidth="1"
                  />
                  <path
                    d="M9.5 -5.5 L8.5 -10 M9.5 -8.5 L11.5 -10"
                    stroke="#fff7e0"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  {d.leader && <circle cx="14.2" cy="-4.5" r="2.2" fill="#ff3b4e" />}
                </g>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Облака на всю ширину экрана в верхней трети */}
      <div className="top-clouds">
        <svg
          className="clouds-svg"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          {/* Нижняя тень облачной полосы */}
          <path
            d="M0 155 L1440 155 L1440 182 L0 182 Z"
            fill="#b7c9df"
            fillOpacity="0.42"
          />

          {/* Непрерывная гряда облаков от левого края до правого */}
          <path
            d="
              M-20 165
              Q-20 115 35 110
              Q55 68 110 74
              Q155 42 210 72
              Q260 52 310 86
              Q365 56 420 84
              Q475 46 535 78
              Q590 48 650 82
              Q710 44 775 78
              Q835 50 895 84
              Q955 52 1015 82
              Q1075 48 1135 80
              Q1195 54 1255 86
              Q1315 58 1370 92
              Q1420 86 1460 122
              L1460 168 L-20 168 Z
            "
            fill="#eef4fc"
            fillOpacity="0.93"
          />
        </svg>
      </div>

      <Snowfall />

      {/* Уменьшенная стена из ёлок на фоне */}
      <div className="pine-wall">
        {Array.from({ length: 22 }).map((_, idx) => (
          <div key={idx} className={`pine pine--${idx % 3}`} />
        ))}
      </div>
    </div>
  );
}