import { motion } from 'framer-motion';

interface KpiCardProps {
  label: string;
  value: string;
  suffix: string;
  change: string;
  positive: boolean;
  delay?: number;
}

export default function KpiCard({ label, value, suffix, change, positive, delay = 0 }: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-5 sm:p-6 group cursor-default"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF6F00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <p className="text-xs sm:text-sm text-gray-400 font-medium tracking-wide uppercase">{label}</p>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl sm:text-3xl font-bold text-white">{value}</span>
        {suffix && <span className="text-sm text-gray-400">{suffix}</span>}
      </div>
      <span
        className={`inline-flex mt-3 text-xs font-semibold px-2 py-1 rounded-full ${
          positive ? 'bg-[#4CAF50]/20 text-[#4CAF50]' : 'bg-[#E60023]/20 text-[#E60023]'
        }`}
      >
        {change}
      </span>
    </motion.div>
  );
}
