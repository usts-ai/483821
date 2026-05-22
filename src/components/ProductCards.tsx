import { motion } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  sku: string;
  image: string;
  sales: number;
  rating: number;
  variations: number;
  status: string;
}

interface ProductCardsProps {
  products: Product[];
}

export default function ProductCards({ products }: ProductCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
      {products.map((p, i) => (
        <motion.article
          key={p.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -8 }}
          className="group relative flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 overflow-hidden cursor-default"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF6F00]/0 to-[#E60023]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0">
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
            />
          </div>
          <div className="relative flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm sm:text-base font-semibold text-white truncate">{p.name}</h3>
              <span
                className={`shrink-0 text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  p.status === 'Actif'
                    ? 'bg-[#4CAF50]/20 text-[#4CAF50]'
                    : 'bg-[#FF6F00]/20 text-[#FF6F00]'
                }`}
              >
                {p.status}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">{p.sku}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-400">
              <span>
                <strong className="text-white">{p.sales}</strong> ventes
              </span>
              <span>
                Note <strong className="text-[#FFD700]">{p.rating}</strong>
              </span>
              <span>
                <strong className="text-[#FFC0CB]">{p.variations}</strong> variations
              </span>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(p.sales / 4, 100)}%` }}
                transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                className="h-full rounded-full bg-gradient-to-r from-[#FF6F00] to-[#E60023]"
              />
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
