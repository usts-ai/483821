import { motion } from 'framer-motion';

const links = [
  { label: 'Mentions legales', href: '#' },
  { label: 'Confidentialite', href: '#' },
  { label: 'Support', href: '#' },
  { label: 'Documentation API', href: '#' },
];

const socials = [
  { name: 'LinkedIn', icon: 'in' },
  { name: 'Instagram', icon: 'ig' },
  { name: 'Twitter', icon: 'x' },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 sm:mt-24 border-t border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-t from-[#FF6F00]/5 to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6F00] to-[#E60023] flex items-center justify-center font-bold text-white">
                T
              </div>
              <div>
                <p className="text-white font-bold">TextilePro Hub</p>
                <p className="text-xs text-gray-500">Textile personnalise Amazon</p>
              </div>
            </motion.div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Plateforme de gestion pour optimiser votre boutique Seller Central, vos fiches produits et vos flux
              automatises.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 6, color: '#FF6F00' }}
                    className="text-sm text-gray-400 hover:text-[#FF6F00] transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Integrations</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF6F00]" />
                Amazon Seller Central
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0079BF]" />
                Trello API
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2CA01C]" />
                QuickBooks Facturation
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Reseaux</h4>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href="#"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#FF6F00] hover:border-[#FF6F00]/50 hover:bg-[#FF6F00]/10 transition-colors text-xs font-bold uppercase"
                  aria-label={s.name}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500"
        >
          <span>2026 TextilePro Hub. Demo visuelle.</span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
            Tous les systemes operationnels
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
