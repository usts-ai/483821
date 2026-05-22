import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import KpiCard from '../components/KpiCard';
import SalesChart from '../components/SalesChart';
import CategoryDonut from '../components/CategoryDonut';
import ProductCards from '../components/ProductCards';
import OrdersPanel from '../components/OrdersPanel';
import IntegrationStatus from '../components/IntegrationStatus';
import {
  kpis,
  salesData,
  categoryData,
  products,
  orders,
  integrations,
} from '../data/mockData';

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState('overview');
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#FF6F00]/15 blur-[120px]" />
        <div className="absolute top-1/2 -left-32 w-[400px] h-[400px] rounded-full bg-[#E60023]/10 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-[#FFC0CB]/10 blur-[80px]" />
      </div>

      <Header activeSection={activeSection} onSectionChange={setActiveSection} />

      <main className="relative pt-28 sm:pt-32 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.section style={{ y: heroY, opacity: heroOpacity }} className="mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden border border-white/10"
          >
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=500&fit=crop"
                alt=""
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            </div>
            <div className="relative px-6 sm:px-10 py-10 sm:py-16">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6F00]/20 border border-[#FF6F00]/40 text-[#FF6F00] text-xs font-semibold mb-4"
              >
                <span className="w-2 h-2 rounded-full bg-[#FF6F00] animate-pulse" />
                Amazon Seller Central
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight max-w-2xl"
              >
                <span className="bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                  Boutique textile
                </span>
                <br />
                <span className="bg-gradient-to-r from-[#FF6F00] to-[#E60023] bg-clip-text text-transparent">
                  optimisee et automatisee
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-sm sm:text-base text-gray-400 max-w-xl leading-relaxed"
              >
                Pilotez vos fiches produits, vos variations et vos flux Trello et facturation depuis un tableau de
                bord unifie.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-6 flex flex-wrap gap-3"
              >
                {['Audit compte', 'Fiches SEO', 'Sync Trello', 'Factures auto'].map((tag, i) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300 hover:border-[#FF6F00]/50 hover:text-[#FF6F00] transition-colors cursor-default"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeSection === 'overview' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                  {kpis.map((k, i) => (
                    <KpiCard key={k.id} {...k} delay={i * 0.08} />
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 p-5 sm:p-6 backdrop-blur-xl"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-bold text-white">Performance des ventes</h2>
                      <span className="text-xs text-[#4CAF50] font-medium">+24% vs N-1</span>
                    </div>
                    <SalesChart data={salesData} />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 p-5 sm:p-6 backdrop-blur-xl"
                  >
                    <h2 className="text-lg font-bold text-white mb-6">Repartition catalogue</h2>
                    <CategoryDonut data={categoryData} />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 p-5 sm:p-6"
                >
                  <h2 className="text-lg font-bold text-white mb-4">Dernieres commandes</h2>
                  <OrdersPanel orders={orders.slice(0, 3)} />
                </motion.div>
              </div>
            )}

            {activeSection === 'orders' && (
              <motion.div className="rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-white">Gestion des commandes</h2>
                    <p className="text-sm text-gray-400 mt-1">Suivi Trello et facturation automatique</p>
                  </div>
                  <div className="flex gap-2">
                    {['Toutes', 'En attente', 'Expediees'].map((f, i) => (
                      <button
                        key={f}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                          i === 0
                            ? 'bg-[#FF6F00]/20 text-[#FF6F00] border border-[#FF6F00]/30'
                            : 'bg-white/5 text-gray-400 border border-white/10'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <OrdersPanel orders={orders} />
              </motion.div>
            )}

            {activeSection === 'products' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-white">Fiches produits optimisees</h2>
                    <p className="text-sm text-gray-400 mt-1">Variations tailles, couleurs et personnalisation</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF6F00] to-[#E60023] text-white text-sm font-semibold self-start"
                  >
                    Nouvelle fiche
                  </motion.button>
                </div>
                <ProductCards products={products} />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                >
                  {[
                    { label: 'Images A+', val: '94%', color: '#4CAF50' },
                    { label: 'Mots-cles SEO', val: '88%', color: '#FF6F00' },
                    { label: 'Variations actives', val: '30', color: '#FFC0CB' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center hover:border-white/20 transition-colors"
                    >
                      <p className="text-2xl font-bold" style={{ color: stat.color }}>
                        {stat.val}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </motion.div>
              </div>
            )}

            {activeSection === 'automation' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Automatisations actives</h2>
                  <p className="text-sm text-gray-400 mt-1">
                    Flux commandes vers Trello et envoi de factures clients
                  </p>
                </div>
                <IntegrationStatus integrations={integrations} />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#FF6F00]/10 to-[#E60023]/5 border border-[#FF6F00]/20 p-6 sm:p-8"
                >
                  <h3 className="text-lg font-bold text-white mb-4">Flux de travail</h3>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-2">
                    {[
                      { step: '1', title: 'Commande Amazon', desc: 'Reception automatique' },
                      { step: '2', title: 'Carte Trello', desc: 'Creation instantanee' },
                      { step: '3', title: 'Production', desc: 'Suivi en temps reel' },
                      { step: '4', title: 'Facture QuickBooks', desc: 'Envoi automatique' },
                    ].map((item, i) => (
                      <div key={item.step} className="flex items-center gap-2 flex-1">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="flex-1 p-4 rounded-xl bg-black/40 border border-white/10 text-center"
                        >
                          <span className="inline-flex w-8 h-8 rounded-full bg-[#FF6F00] text-white text-sm font-bold items-center justify-center mb-2">
                            {item.step}
                          </span>
                          <p className="text-sm font-semibold text-white">{item.title}</p>
                          <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                        </motion.div>
                        {i < 3 && (
                          <svg
                            className="hidden sm:block w-6 h-6 text-[#FF6F00] shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
