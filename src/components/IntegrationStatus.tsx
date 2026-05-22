import { motion } from 'framer-motion';

interface Integration {
  name: string;
  status: string;
  icon: string;
  color: string;
}

interface IntegrationStatusProps {
  integrations: Integration[];
}

export default function IntegrationStatus({ integrations }: IntegrationStatusProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {integrations.map((int, i) => (
        <motion.div
          key={int.name}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ scale: 1.03, borderColor: int.color }}
          className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 transition-colors"
        >
          <motion.div
            animate={{ boxShadow: [`0 0 0 0 ${int.color}40`, `0 0 0 12px ${int.color}00`] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0"
            style={{ backgroundColor: `${int.color}30`, color: int.color }}
          >
            {int.icon.slice(0, 2).toUpperCase()}
          </motion.div>
          <div className="min-w-0">
            <p className="text-white font-semibold text-sm truncate">{int.name}</p>
            <p className="text-xs mt-1 flex items-center gap-2" style={{ color: int.color }}>
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              {int.status}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
