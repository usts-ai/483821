import { motion } from 'framer-motion';

interface SalesChartProps {
  data: { month: string; value: number }[];
}

export default function SalesChart({ data }: SalesChartProps) {
  const max = Math.max(...data.map((d) => d.value));
  const height = 180;

  return (
    <div className="w-full overflow-x-auto pb-2">
      <svg viewBox={`0 0 ${data.length * 48} ${height + 40}`} className="w-full min-w-[480px] h-auto">
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF6F00" />
            <stop offset="100%" stopColor="#E60023" />
          </linearGradient>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF6F00" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF6F00" stopOpacity="0" />
          </linearGradient>
        </defs>
        {data.map((d, i) => {
          const barH = (d.value / max) * height;
          const x = i * 48 + 12;
          return (
            <g key={d.month}>
              <motion.rect
                x={x}
                y={height - barH + 10}
                width={28}
                height={barH}
                rx={6}
                fill="url(#barGrad)"
                initial={{ height: 0, y: height + 10 }}
                animate={{ height: barH, y: height - barH + 10 }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: 'easeOut' }}
              />
              <text x={x + 14} y={height + 32} textAnchor="middle" fill="#9ca3af" fontSize="10">
                {d.month}
              </text>
            </g>
          );
        })}
        <motion.polyline
          fill="none"
          stroke="#FFC0CB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          points={data
            .map((d, i) => {
              const barH = (d.value / max) * height;
              return `${i * 48 + 26},${height - barH + 6}`;
            })
            .join(' ')}
        />
      </svg>
    </div>
  );
}
