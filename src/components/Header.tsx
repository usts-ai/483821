import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navSections } from '../data/mockData';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
}

const menuItems = [
  { label: 'Boutique', items: ['Catalogue', 'Variations', 'SEO fiches'] },
  { label: 'Outils', items: ['Trello sync', 'Facturation', 'Rapports'] },
];

export default function Header({ activeSection, onSectionChange }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl mt-4 rounded-2xl bg-black/60 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-[#FF6F00]/10">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 12, scale: 1.1 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6F00] to-[#E60023] flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-[#FF6F00]/30"
            >
              T
            </motion.div>
            <div className="hidden xs:block">
              <p className="text-white font-bold text-sm sm:text-base leading-tight">TextilePro</p>
              <p className="text-[10px] sm:text-xs text-[#FF6F00]">Seller Central Hub</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {navSections.map((s) => (
              <motion.button
                key={s.id}
                onClick={() => onSectionChange(s.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors ${
                  activeSection === s.id ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {activeSection === s.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-gradient-to-r from-[#FF6F00]/30 to-[#E60023]/20 border border-[#FF6F00]/40 rounded-xl"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{s.label}</span>
              </motion.button>
            ))}
            {menuItems.map((menu) => (
              <div
                key={menu.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(menu.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="px-4 py-2 text-sm text-gray-400 hover:text-white font-medium flex items-center gap-1">
                  {menu.label}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                  </svg>
                </button>
                <AnimatePresence>
                  {openDropdown === menu.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute top-full left-0 mt-2 w-48 py-2 rounded-xl bg-[#1a1a1a] border border-white/10 shadow-xl"
                    >
                      {menu.items.map((item) => (
                        <button
                          key={item}
                          className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-[#FF6F00] hover:bg-white/5 transition-colors"
                        >
                          {item}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF6F00] to-[#E60023] text-white text-sm font-semibold shadow-lg shadow-[#FF6F00]/25"
            >
              <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
              Live Amazon
            </motion.button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-white rounded-lg hover:bg-white/10"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-white/10"
            >
              <div className="px-4 py-4 flex flex-col gap-2">
                {navSections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      onSectionChange(s.id);
                      setMobileOpen(false);
                    }}
                    className={`text-left px-4 py-3 rounded-xl text-sm font-medium ${
                      activeSection === s.id
                        ? 'bg-[#FF6F00]/20 text-[#FF6F00] border border-[#FF6F00]/30'
                        : 'text-gray-300 hover:bg-white/5'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
