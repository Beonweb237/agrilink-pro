export type OrderStatus = 'Devis' | 'N\u00e9gociation' | 'En attente' | 'Confirm\u00e9e' | 'En pr\u00e9paration' | 'Exp\u00e9di\u00e9e' | 'Livr\u00e9e' | 'Annul\u00e9e' | 'Litige';

export interface OrderProduct {
  name: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
  image: string;
}

export interface OrderParty {
  id: string;
  name: string;
  avatar: string;
  role: 'Producteur' | 'Distributeur';
  location: string;
  phone: string;
  email: string;
  verified: boolean;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  date: string;
  time: string;
  completed: boolean;
  current: boolean;
}

export interface OrderPayment {
  type: string;
  amount: number;
  status: 'Pay\u00e9' | 'En attente' | 'D\u00e9duite';
  method?: string;
}

export interface Order {
  id: string;
  status: OrderStatus;
  products: OrderProduct[];
  producer: OrderParty;
  distributor: OrderParty;
  totalAmount: number;
  commission: number;
  commissionRate: number;
  transport: number;
  grandTotal: number;
  createdAt: string;
  updatedAt: string;
  timeline: OrderTimelineEvent[];
  pickupAddress: string;
  deliveryAddress: string;
  transporter: string;
  trackingNumber: string;
  estimatedDelivery: string;
  payments: OrderPayment[];
  route: { lat: number; lng: number }[];
  originCity: string;
  destinationCity: string;
}

export const orders: Order[] = [
  {
    id: 'CMD-2026-0123',
    status: 'En pr\u00e9paration',
    products: [
      { name: 'Cacao bio UTZ', quantity: 5000, unit: 'kg', unitPrice: 3200, total: 16000000, image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=100' },
    ],
    producer: {
      id: 'p9', name: 'Cacaoy\u00e8res de Mbanga', avatar: '/producer-1.jpg',
      role: 'Producteur', location: 'Mbanga, Littoral',
      phone: '+237 677 66 77 88', email: 'contact@cacaoyeres-mbanga.cm', verified: true,
    },
    distributor: {
      id: 'd2', name: 'Export Cacao & Co', avatar: '/producer-3.jpg',
      role: 'Distributeur', location: 'Douala, Littoral',
      phone: '+237 677 12 34 56', email: 'contact@exportcacao.cm', verified: true,
    },
    totalAmount: 16000000,
    commission: 512000,
    commissionRate: 3.2,
    transport: 150000,
    grandTotal: 16662000,
    createdAt: '29/05/2026',
    updatedAt: '01/06/2026',
    timeline: [
      { status: 'Devis', date: '29/05', time: '09:30', completed: true, current: false },
      { status: 'N\u00e9gociation', date: '29/05', time: '14:15', completed: true, current: false },
      { status: 'Confirm\u00e9e', date: '30/05', time: '10:00', completed: true, current: false },
      { status: 'En pr\u00e9paration', date: '01/06', time: '08:00', completed: true, current: true },
      { status: 'Exp\u00e9di\u00e9e', date: '', time: '', completed: false, current: false },
      { status: 'Livr\u00e9e', date: '', time: '', completed: false, current: false },
    ],
    pickupAddress: 'Mbanga, Cacaoy\u00e8res de Mbanga',
    deliveryAddress: 'Douala, Bonanjo, Entrep\u00f4t ECC',
    transporter: 'Cameroun Express',
    trackingNumber: 'TRK-CMR-789456',
    estimatedDelivery: '4 juin 2026',
    payments: [
      { type: 'Acompte (30%)', amount: 4800000, status: 'Pay\u00e9', method: 'Virement bancaire' },
      { type: 'Solde', amount: 11200000, status: 'En attente' },
      { type: 'Commission', amount: 512000, status: 'D\u00e9duite' },
    ],
    route: [
      { lat: 4.6, lng: 9.5 },
      { lat: 4.3, lng: 9.7 },
      { lat: 4.05, lng: 9.7 },
    ],
    originCity: 'Mbanga',
    destinationCity: 'Douala',
  },
  {
    id: 'CMD-2026-0087',
    status: 'Exp\u00e9di\u00e9e',
    products: [
      { name: 'Mangue Kent', quantity: 50, unit: 'carton 5kg', unitPrice: 1200, total: 60000, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=100' },
      { name: 'Avocat Hass', quantity: 30, unit: 'carton 4kg', unitPrice: 1800, total: 54000, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=100' },
    ],
    producer: {
      id: 'p2', name: 'Les Vergers de Bafoussam', avatar: '/producer-2.jpg',
      role: 'Producteur', location: 'Bafoussam, Ouest',
      phone: '+237 699 11 22 33', email: 'vergers@bafoussam.cm', verified: true,
    },
    distributor: {
      id: 'd4', name: 'Afrique Fra\u00eeche Distribution', avatar: '/producer-4.jpg',
      role: 'Distributeur', location: 'Yaound\u00e9, Centre',
      phone: '+237 699 88 77 66', email: 'commandes@afriquefraiche.cm', verified: true,
    },
    totalAmount: 640000,
    commission: 20480,
    commissionRate: 3.2,
    transport: 45000,
    grandTotal: 705480,
    createdAt: '26/05/2026',
    updatedAt: '30/05/2026',
    timeline: [
      { status: 'Devis', date: '26/05', time: '10:00', completed: true, current: false },
      { status: 'N\u00e9gociation', date: '26/05', time: '11:00', completed: true, current: false },
      { status: 'Confirm\u00e9e', date: '27/05', time: '09:00', completed: true, current: false },
      { status: 'En pr\u00e9paration', date: '28/05', time: '14:00', completed: true, current: false },
      { status: 'Exp\u00e9di\u00e9e', date: '30/05', time: '16:00', completed: true, current: true },
      { status: 'Livr\u00e9e', date: '', time: '', completed: false, current: false },
    ],
    pickupAddress: 'Bafoussam, Les Vergers de Bafoussam',
    deliveryAddress: 'Yaound\u00e9, Mfoundi, March\u00e9 Mokolo',
    transporter: 'Express Fruits CM',
    trackingNumber: 'TRK-CMR-456123',
    estimatedDelivery: '2 juin 2026',
    payments: [
      { type: 'Total', amount: 640000, status: 'Pay\u00e9', method: 'Orange Money' },
      { type: 'Commission', amount: 20480, status: 'D\u00e9duite' },
    ],
    route: [
      { lat: 5.4, lng: 10.4 },
      { lat: 5.0, lng: 10.2 },
      { lat: 4.85, lng: 9.7 },
      { lat: 3.85, lng: 11.5 },
    ],
    originCity: 'Bafoussam',
    destinationCity: 'Yaound\u00e9',
  },
  {
    id: 'CMD-2026-0103',
    status: 'Confirm\u00e9e',
    products: [
      { name: 'Huile de palme raffin\u00e9e', quantity: 1000, unit: 'L', unitPrice: 850, total: 850000, image: 'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=100' },
    ],
    producer: {
      id: 'p6', name: 'Huilerie du Cameroun', avatar: '/producer-3.jpg',
      role: 'Producteur', location: 'Douala, Littoral',
      phone: '+237 677 33 44 55', email: 'contact@huilerie.cm', verified: true,
    },
    distributor: {
      id: 'd1', name: 'Cameroun Distribution SARL', avatar: '/producer-3.jpg',
      role: 'Distributeur', location: 'Douala, Littoral',
      phone: '+237 677 11 22 33', email: 'contact@cameroundistribution.cm', verified: true,
    },
    totalAmount: 850000,
    commission: 27200,
    commissionRate: 3.2,
    transport: 50000,
    grandTotal: 927200,
    createdAt: '30/05/2026',
    updatedAt: '30/05/2026',
    timeline: [
      { status: 'Devis', date: '30/05', time: '08:00', completed: true, current: false },
      { status: 'N\u00e9gociation', date: '30/05', time: '09:30', completed: true, current: false },
      { status: 'Confirm\u00e9e', date: '30/05', time: '10:00', completed: true, current: true },
      { status: 'En pr\u00e9paration', date: '', time: '', completed: false, current: false },
      { status: 'Exp\u00e9di\u00e9e', date: '', time: '', completed: false, current: false },
      { status: 'Livr\u00e9e', date: '', time: '', completed: false, current: false },
    ],
    pickupAddress: 'Douala, Bonaberi, Huilerie du Cameroun',
    deliveryAddress: 'Douala, Akwa, Entrep\u00f4t CDS',
    transporter: 'Cameroun Express',
    trackingNumber: 'TRK-CMR-789123',
    estimatedDelivery: '5 juin 2026',
    payments: [
      { type: 'Acompte (50%)', amount: 425000, status: 'Pay\u00e9', method: 'MTN MoMo' },
      { type: 'Solde', amount: 425000, status: 'En attente' },
      { type: 'Commission', amount: 27200, status: 'D\u00e9duite' },
    ],
    route: [
      { lat: 4.07, lng: 9.7 },
      { lat: 4.05, lng: 9.7 },
    ],
    originCity: 'Douala',
    destinationCity: 'Douala',
  },
  {
    id: 'CMD-2026-0115',
    status: 'En attente',
    products: [
      { name: 'Ma\u00efs jaune grain', quantity: 10000, unit: 'kg', unitPrice: 320, total: 3200000, image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=100' },
      { name: 'Haricot blanc', quantity: 2000, unit: 'kg', unitPrice: 580, total: 1160000, image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=100' },
    ],
    producer: {
      id: 'p11', name: 'Soci\u00e9t\u00e9 des Cultures de la Sanaga', avatar: '/producer-3.jpg',
      role: 'Producteur', location: '\u00c9d\u00e9a, Littoral',
      phone: '+237 677 55 66 77', email: 'contact@cerealesnord.cm', verified: true,
    },
    distributor: {
      id: 'd7', name: 'C\u00e9r\u00e9ales Nord SA', avatar: '/producer-4.jpg',
      role: 'Distributeur', location: 'Garoua, Nord',
      phone: '+237 699 22 33 44', email: 'contact@cerealesnord.cm', verified: true,
    },
    totalAmount: 4360000,
    commission: 139520,
    commissionRate: 3.2,
    transport: 180000,
    grandTotal: 4679520,
    createdAt: '31/05/2026',
    updatedAt: '31/05/2026',
    timeline: [
      { status: 'Devis', date: '31/05', time: '10:00', completed: true, current: false },
      { status: 'N\u00e9gociation', date: '31/05', time: '11:30', completed: true, current: false },
      { status: 'Confirm\u00e9e', date: '', time: '', completed: false, current: true },
      { status: 'En pr\u00e9paration', date: '', time: '', completed: false, current: false },
      { status: 'Exp\u00e9di\u00e9e', date: '', time: '', completed: false, current: false },
      { status: 'Livr\u00e9e', date: '', time: '', completed: false, current: false },
    ],
    pickupAddress: '\u00c9d\u00e9a, Soci\u00e9t\u00e9 des Cultures de la Sanaga',
    deliveryAddress: 'Garoua, March\u00e9 Central',
    transporter: 'Transport du Nord',
    trackingNumber: 'TRK-CMR-147258',
    estimatedDelivery: '10 juin 2026',
    payments: [
      { type: 'Total', amount: 4360000, status: 'En attente' },
      { type: 'Commission', amount: 139520, status: 'D\u00e9duite' },
    ],
    route: [
      { lat: 3.8, lng: 10.1 },
      { lat: 4.5, lng: 10.5 },
      { lat: 5.3, lng: 10.8 },
      { lat: 6.8, lng: 11.2 },
      { lat: 9.3, lng: 13.4 },
    ],
    originCity: '\u00c9d\u00e9a',
    destinationCity: 'Garoua',
  },
  {
    id: 'CMD-2026-0120',
    status: 'N\u00e9gociation',
    products: [
      { name: 'Banane Plantain', quantity: 5000, unit: 'kg', unitPrice: 450, total: 2250000, image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=100' },
      { name: 'Manioc frais', quantity: 8000, unit: 'kg', unitPrice: 180, total: 1440000, image: 'https://images.unsplash.com/photo-1596557638703-6548f3a09bb1?w=100' },
    ],
    producer: {
      id: 'p14', name: 'Igname et Manioc du Centre', avatar: '/producer-2.jpg',
      role: 'Producteur', location: 'Ntui, Centre',
      phone: '+237 699 77 88 99', email: 'contact@tubercules.cm', verified: true,
    },
    distributor: {
      id: 'd5', name: 'Super U Cameroun', avatar: '/producer-4.jpg',
      role: 'Distributeur', location: 'Yaound\u00e9, Centre',
      phone: '+237 677 99 00 11', email: 'achats@superu.cm', verified: true,
    },
    totalAmount: 3690000,
    commission: 118080,
    commissionRate: 3.2,
    transport: 120000,
    grandTotal: 3928080,
    createdAt: '01/06/2026',
    updatedAt: '01/06/2026',
    timeline: [
      { status: 'Devis', date: '01/06', time: '09:00', completed: true, current: false },
      { status: 'N\u00e9gociation', date: '01/06', time: '10:30', completed: true, current: true },
      { status: 'Confirm\u00e9e', date: '', time: '', completed: false, current: false },
      { status: 'En pr\u00e9paration', date: '', time: '', completed: false, current: false },
      { status: 'Exp\u00e9di\u00e9e', date: '', time: '', completed: false, current: false },
      { status: 'Livr\u00e9e', date: '', time: '', completed: false, current: false },
    ],
    pickupAddress: 'Ntui, Ferme Tubercules du Centre',
    deliveryAddress: 'Yaound\u00e9, Super U Essos',
    transporter: 'Cameroun Express',
    trackingNumber: '',
    estimatedDelivery: 'Non d\u00e9finie',
    payments: [
      { type: 'Total', amount: 3690000, status: 'En attente' },
      { type: 'Commission', amount: 118080, status: 'D\u00e9duite' },
    ],
    route: [
      { lat: 4.45, lng: 11.6 },
      { lat: 4.2, lng: 11.5 },
      { lat: 3.85, lng: 11.5 },
    ],
    originCity: 'Ntui',
    destinationCity: 'Yaound\u00e9',
  },
  {
    id: 'CMD-2026-0121',
    status: 'Exp\u00e9di\u00e9e',
    products: [
      { name: 'Poulet de chair', quantity: 100, unit: 'carton 12kg', unitPrice: 3500, total: 350000, image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5afed7?w=100' },
      { name: '\u0152ufs frais', quantity: 50, unit: 'plateau 30', unitPrice: 1800, total: 90000, image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5afed7?w=100' },
    ],
    producer: {
      id: 'p5', name: 'Ferme Avicole Nkono', avatar: '/producer-3.jpg',
      role: 'Producteur', location: 'Yaound\u00e9, Centre',
      phone: '+237 699 44 55 66', email: 'contact@fermenkono.cm', verified: true,
    },
    distributor: {
      id: 'd9', name: 'Fresh Market SARL', avatar: '/producer-4.jpg',
      role: 'Distributeur', location: 'Bamenda, Nord-Ouest',
      phone: '+237 677 44 33 22', email: 'contact@freshmarket.cm', verified: true,
    },
    totalAmount: 440000,
    commission: 14080,
    commissionRate: 3.2,
    transport: 85000,
    grandTotal: 539080,
    createdAt: '28/05/2026',
    updatedAt: '30/05/2026',
    timeline: [
      { status: 'Devis', date: '28/05', time: '08:00', completed: true, current: false },
      { status: 'N\u00e9gociation', date: '28/05', time: '10:00', completed: true, current: false },
      { status: 'Confirm\u00e9e', date: '29/05', time: '09:00', completed: true, current: false },
      { status: 'En pr\u00e9paration', date: '29/05', time: '16:00', completed: true, current: false },
      { status: 'Exp\u00e9di\u00e9e', date: '30/05', time: '08:00', completed: true, current: true },
      { status: 'Livr\u00e9e', date: '', time: '', completed: false, current: false },
    ],
    pickupAddress: 'Yaound\u00e9, Ferme Avicole Nkono',
    deliveryAddress: 'Bamenda, Fresh Market SARL',
    transporter: 'Froid Express CM',
    trackingNumber: 'TRK-CMR-369852',
    estimatedDelivery: '3 juin 2026',
    payments: [
      { type: 'Total', amount: 440000, status: 'Pay\u00e9', method: 'Carte bancaire' },
      { type: 'Commission', amount: 14080, status: 'D\u00e9duite' },
    ],
    route: [
      { lat: 3.85, lng: 11.5 },
      { lat: 4.0, lng: 11.0 },
      { lat: 4.5, lng: 10.5 },
      { lat: 5.95, lng: 10.15 },
    ],
    originCity: 'Yaound\u00e9',
    destinationCity: 'Bamenda',
  },
  {
    id: 'CMD-2026-0122',
    status: 'Confirm\u00e9e',
    products: [
      { name: 'Tilapia vivant', quantity: 200, unit: 'kg', unitPrice: 2500, total: 500000, image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=100' },
      { name: 'Crevettes', quantity: 50, unit: 'kg', unitPrice: 4000, total: 200000, image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=100' },
    ],
    producer: {
      id: 'p13', name: 'Ferme Aquacole de Douala', avatar: '/producer-3.jpg',
      role: 'Producteur', location: 'Douala, Littoral',
      phone: '+237 677 22 33 44', email: 'aquakribi@ferme-aqua.cm', verified: true,
    },
    distributor: {
      id: 'd6', name: 'Cha\u00eene du Froid Cameroun', avatar: '/producer-3.jpg',
      role: 'Distributeur', location: 'Douala, Littoral',
      phone: '+237 677 77 88 99', email: 'logistique@chainefroid.cm', verified: true,
    },
    totalAmount: 700000,
    commission: 22400,
    commissionRate: 3.2,
    transport: 50000,
    grandTotal: 772400,
    createdAt: '25/05/2026',
    updatedAt: '26/05/2026',
    timeline: [
      { status: 'Devis', date: '25/05', time: '10:00', completed: true, current: false },
      { status: 'N\u00e9gociation', date: '25/05', time: '11:30', completed: true, current: false },
      { status: 'Confirm\u00e9e', date: '26/05', time: '08:00', completed: true, current: true },
      { status: 'En pr\u00e9paration', date: '', time: '', completed: false, current: false },
      { status: 'Exp\u00e9di\u00e9e', date: '', time: '', completed: false, current: false },
      { status: 'Livr\u00e9e', date: '', time: '', completed: false, current: false },
    ],
    pickupAddress: 'Douala, Ferme Aquacole de Douala',
    deliveryAddress: 'Douala, Port Autonome de Douala',
    transporter: 'Froid Express CM',
    trackingNumber: 'TRK-CMR-741852',
    estimatedDelivery: '6 juin 2026',
    payments: [
      { type: 'Acompte (30%)', amount: 210000, status: 'Pay\u00e9', method: 'Virement bancaire' },
      { type: 'Solde', amount: 490000, status: 'En attente' },
      { type: 'Commission', amount: 22400, status: 'D\u00e9duite' },
    ],
    route: [
      { lat: 4.05, lng: 9.7 },
      { lat: 4.05, lng: 9.75 },
    ],
    originCity: 'Douala',
    destinationCity: 'Douala',
  },
  {
    id: 'CMD-2026-0042',
    status: 'Livr\u00e9e',
    products: [
      { name: 'Caf\u00e9 Arabica Penja Grade A', quantity: 2000, unit: 'kg', unitPrice: 3500, total: 7000000, image: 'https://images.unsplash.com/photo-1524350876685-274059332603?w=100' },
    ],
    producer: {
      id: 'p1', name: 'Coop\u00e9rative Caf\u00e9 du Haut-Penja', avatar: '/producer-1.jpg',
      role: 'Producteur', location: 'Penja, Ouest',
      phone: '+237 699 00 11 22', email: 'coop@hautpenja.cm', verified: true,
    },
    distributor: {
      id: 'd5', name: 'Bio Afrique Import-Export', avatar: '/producer-4.jpg',
      role: 'Distributeur', location: 'Yaound\u00e9, Centre',
      phone: '+237 696 33 44 55', email: 'bio@bioafrique.cm', verified: true,
    },
    totalAmount: 7000000,
    commission: 224000,
    commissionRate: 3.2,
    transport: 200000,
    grandTotal: 7424000,
    createdAt: '20/05/2026',
    updatedAt: '27/05/2026',
    timeline: [
      { status: 'Devis', date: '20/05', time: '10:00', completed: true, current: false },
      { status: 'N\u00e9gociation', date: '20/05', time: '14:00', completed: true, current: false },
      { status: 'Confirm\u00e9e', date: '21/05', time: '09:00', completed: true, current: false },
      { status: 'En pr\u00e9paration', date: '22/05', time: '08:00', completed: true, current: false },
      { status: 'Exp\u00e9di\u00e9e', date: '25/05', time: '08:00', completed: true, current: false },
      { status: 'Livr\u00e9e', date: '27/05', time: '12:00', completed: true, current: true },
    ],
    pickupAddress: 'Penja, Coop\u00e9rative Caf\u00e9 du Haut-Penja',
    deliveryAddress: 'Yaound\u00e9, Bio Afrique Import-Export',
    transporter: 'Express Caf\u00e9 CM',
    trackingNumber: 'TRK-CMR-963741',
    estimatedDelivery: '27 mai 2026',
    payments: [
      { type: 'Total', amount: 7000000, status: 'Pay\u00e9', method: 'Virement bancaire' },
      { type: 'Commission', amount: 224000, status: 'D\u00e9duite' },
    ],
    route: [
      { lat: 4.6, lng: 9.68 },
      { lat: 4.5, lng: 10.0 },
      { lat: 4.2, lng: 10.5 },
      { lat: 3.85, lng: 11.5 },
    ],
    originCity: 'Penja',
    destinationCity: 'Yaound\u00e9',
  },
];

export const statusFilters = [
  'Toutes',
  'En n\u00e9gociation',
  'En attente',
  'Confirm\u00e9es',
  'En pr\u00e9paration',
  'Exp\u00e9di\u00e9es',
  'Livr\u00e9es',
  'Litiges',
] as const;

export const statusColors: Record<OrderStatus, string> = {
  'Devis': '#75756B',
  'N\u00e9gociation': '#EF6C00',
  'En attente': '#F9A825',
  'Confirm\u00e9e': '#1565C0',
  'En pr\u00e9paration': '#6A1B9A',
  'Exp\u00e9di\u00e9e': '#42A5F5',
  'Livr\u00e9e': '#388E3C',
  'Annul\u00e9e': '#D32F2F',
  'Litige': '#D32F2F',
};

export const statusBgColors: Record<OrderStatus, string> = {
  'Devis': '#F5F5F0',
  'N\u00e9gociation': '#FFF3E0',
  'En attente': '#FFF8E1',
  'Confirm\u00e9e': '#E3F2FD',
  'En pr\u00e9paration': '#F3E5F5',
  'Exp\u00e9di\u00e9e': '#E1F5FE',
  'Livr\u00e9e': '#E8F5E9',
  'Annul\u00e9e': '#FFEBEE',
  'Litige': '#FFEBEE',
};
