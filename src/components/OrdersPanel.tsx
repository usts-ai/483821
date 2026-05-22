import { motion } from 'framer-motion';

interface Order {
  id: string;
  client: string;
  produit: string;
  montant: string;
  statut: string;
  trello: boolean;
  facture: boolean;
}

interface OrdersPanelProps {
  orders: Order[];
}

const statusColors: Record<string, string> = {
  Expedie: 'bg-[#4CAF50]/20 text-[#4CAF50]',
  'En production': 'bg-[#FF6F00]/20 text-[#FF6F00]',
  'Facture envoyee': 'bg-[#0079BF]/20 text-[#87CEEB]',
  'Nouvelle commande': 'bg-[#E60023]/20 text-[#FFC0CB]',
};

export default function OrdersPanel({ orders }: OrdersPanelProps) {
  return (
    <div className="overflow-x-auto -mx-1">
      <table className="w-full min-w-[600px] text-sm">
        <thead>
          <tr className="text-left text-xs text-gray-500 uppercase tracking-wider border-b border-white/10">
            <th className="pb-3 pr-4 font-medium">Commande</th>
            <th className="pb-3 pr-4 font-medium">Client</th>
            <th className="pb-3 pr-4 font-medium">Produit</th>
            <th className="pb-3 pr-4 font-medium">Montant</th>
            <th className="pb-3 pr-4 font-medium">Statut</th>
            <th className="pb-3 font-medium text-center">Sync</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o, i) => (
            <motion.tr
              key={o.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ backgroundColor: 'rgba(255,111,0,0.05)' }}
              className="border-b border-white/5 transition-colors"
            >
              <td className="py-4 pr-4 font-mono text-[#FF6F00] text-xs">{o.id}</td>
              <td className="py-4 pr-4 text-white">{o.client}</td>
              <td className="py-4 pr-4 text-gray-300 max-w-[140px] truncate">{o.produit}</td>
              <td className="py-4 pr-4 text-white font-medium">{o.montant}</td>
              <td className="py-4 pr-4">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[o.statut] || 'bg-white/10 text-gray-300'}`}>
                  {o.statut}
                </span>
              </td>
              <td className="py-4">
                <div className="flex justify-center gap-2">
                  <span
                    title="Trello"
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                      o.trello ? 'bg-[#0079BF]/30 text-[#87CEEB]' : 'bg-white/5 text-gray-600'
                    }`}
                  >
                    T
                  </span>
                  <span
                    title="Facture"
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                      o.facture ? 'bg-[#2CA01C]/30 text-[#4CAF50]' : 'bg-white/5 text-gray-600'
                    }`}
                  >
                    F
                  </span>
                </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
