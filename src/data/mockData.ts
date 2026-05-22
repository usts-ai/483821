export const kpis = [
  { id: 'revenue', label: 'Chiffre d affaires', value: '48 920', suffix: 'EUR', change: '+18,4%', positive: true },
  { id: 'orders', label: 'Commandes', value: '1 247', suffix: '', change: '+12,1%', positive: true },
  { id: 'conversion', label: 'Taux de conversion', value: '4,8', suffix: '%', change: '+0,6 pt', positive: true },
  { id: 'listings', label: 'Fiches optimisees', value: '86', suffix: '/ 94', change: '92%', positive: true },
];

export const salesData = [
  { month: 'Jan', value: 3200 },
  { month: 'Fev', value: 4100 },
  { month: 'Mar', value: 3800 },
  { month: 'Avr', value: 5200 },
  { month: 'Mai', value: 6100 },
  { month: 'Juin', value: 7200 },
  { month: 'Juil', value: 6800 },
  { month: 'Aou', value: 8100 },
  { month: 'Sep', value: 9200 },
  { month: 'Oct', value: 10400 },
  { month: 'Nov', value: 11800 },
  { month: 'Dec', value: 13200 },
];

export const categoryData = [
  { name: 'T-shirts', value: 42, color: '#FF6F00' },
  { name: 'Hoodies', value: 28, color: '#E60023' },
  { name: 'Sacs', value: 15, color: '#4CAF50' },
  { name: 'Accessoires', value: 15, color: '#FFC0CB' },
];

export const products = [
  {
    id: 1,
    name: 'T-shirt personnalise premium',
    sku: 'TXT-001-BLK',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    sales: 342,
    rating: 4.8,
    variations: 12,
    status: 'Actif',
  },
  {
    id: 2,
    name: 'Hoodie brode sur mesure',
    sku: 'HDX-204-GRY',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f6a7093f?w=400&h=400&fit=crop',
    sales: 218,
    rating: 4.6,
    variations: 8,
    status: 'Actif',
  },
  {
    id: 3,
    name: 'Tote bag textile ecologique',
    sku: 'TBG-089-NAT',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&h=400&fit=crop',
    sales: 156,
    rating: 4.9,
    variations: 4,
    status: 'Optimisation',
  },
  {
    id: 4,
    name: 'Casquette brodee logo',
    sku: 'CAP-112-WHT',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e808?w=400&h=400&fit=crop',
    sales: 89,
    rating: 4.4,
    variations: 6,
    status: 'Actif',
  },
];

export const orders = [
  { id: '#AMZ-48291', client: 'Marie L.', produit: 'T-shirt XL Noir', montant: '34,90 EUR', statut: 'Expedie', trello: true, facture: true },
  { id: '#AMZ-48290', client: 'Thomas B.', produit: 'Hoodie L Gris', montant: '59,90 EUR', statut: 'En production', trello: true, facture: false },
  { id: '#AMZ-48289', client: 'Sophie M.', produit: 'Tote bag Naturel', montant: '24,90 EUR', statut: 'Facture envoyee', trello: true, facture: true },
  { id: '#AMZ-48288', client: 'Lucas D.', produit: 'T-shirt M Blanc', montant: '29,90 EUR', statut: 'Nouvelle commande', trello: false, facture: false },
  { id: '#AMZ-48287', client: 'Emma R.', produit: 'Casquette Brodee', montant: '22,90 EUR', statut: 'Expedie', trello: true, facture: true },
];

export const integrations = [
  { name: 'Amazon Seller Central', status: 'Connecte', icon: 'amazon', color: '#FF6F00' },
  { name: 'Trello', status: 'Synchronise', icon: 'trello', color: '#0079BF' },
  { name: 'QuickBooks', status: 'Facturation auto', icon: 'invoice', color: '#2CA01C' },
  { name: 'Amazon Custom', status: 'Actif', icon: 'custom', color: '#E60023' },
];

export const navSections = [
  { id: 'overview', label: 'Vue d ensemble' },
  { id: 'orders', label: 'Commandes' },
  { id: 'products', label: 'Produits' },
  { id: 'automation', label: 'Automatisations' },
];
