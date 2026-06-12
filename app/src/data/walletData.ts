export type TransactionType = 'D\u00e9p\u00f4t' | 'Retrait' | 'Paiement' | 'Commission' | 'Remboursement' | 'Escrow';
export type TransactionStatus = 'R\u00e9ussi' | 'En attente' | '\u00c9chou\u00e9';

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  description: string;
  orderId?: string;
  counterparty?: string;
  amount: number;
  balanceAfter: number;
  status: TransactionStatus;
  method?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'mtn_momo' | 'orange_money';
  name: string;
  number: string;
  expiry?: string;
  isDefault: boolean;
}

export interface ProducerStats {
  balance: number;
  pendingValidation: number;
  withdrawnThisMonth: number;
  totalEarnings: number;
}

export interface DistributorStats {
  balance: number;
  inEscrow: number;
  spentThisMonth: number;
  totalSpent: number;
}

export const producerStats: ProducerStats = {
  balance: 8450000,
  pendingValidation: 2100000,
  withdrawnThisMonth: 5200000,
  totalEarnings: 45200000,
};

export const distributorStats: DistributorStats = {
  balance: 12000000,
  inEscrow: 4500000,
  spentThisMonth: 8200000,
  totalSpent: 67500000,
};

export const transactions: Transaction[] = [
  { id: 'TX-001', date: '03/06/2026', type: 'Paiement', description: 'CMD-2026-0123 \u2014 Export Cacao & Co', orderId: 'CMD-2026-0123', counterparty: 'Export Cacao & Co', amount: 16000000, balanceAfter: 8450000, status: 'R\u00e9ussi', method: 'Virement' },
  { id: 'TX-002', date: '02/06/2026', type: 'Commission', description: 'Commission AgriLink (3.2%)', amount: -512000, balanceAfter: 8450000, status: 'R\u00e9ussi' },
  { id: 'TX-003', date: '01/06/2026', type: 'Retrait', description: 'Retrait MTN MoMo +237 650 12 34 56', amount: -5000000, balanceAfter: 8962000, status: 'En attente', method: 'MTN MoMo' },
  { id: 'TX-004', date: '31/05/2026', type: 'Paiement', description: 'CMD-2026-0087 \u2014 Afrique Fra\u00eeche Distribution', orderId: 'CMD-2026-0087', counterparty: 'Afrique Fra\u00eeche Distribution', amount: 640000, balanceAfter: 13962000, status: 'R\u00e9ussi', method: 'Orange Money' },
  { id: 'TX-005', date: '30/05/2026', type: 'D\u00e9p\u00f4t', description: 'D\u00e9p\u00f4t Orange Money', amount: 10000000, balanceAfter: 13322000, status: 'R\u00e9ussi', method: 'Orange Money' },
  { id: 'TX-006', date: '28/05/2026', type: 'Paiement', description: 'CMD-2026-0042 \u2014 Bio Afrique Import-Export', orderId: 'CMD-2026-0042', counterparty: 'Bio Afrique Import-Export', amount: 7000000, balanceAfter: 3322000, status: 'R\u00e9ussi', method: 'Virement' },
  { id: 'TX-007', date: '25/05/2026', type: 'Commission', description: 'Commission AgriLink (3.2%)', amount: -224000, balanceAfter: 3322000, status: 'R\u00e9ussi' },
  { id: 'TX-008', date: '22/05/2026', type: 'Retrait', description: 'Retrait banque ECOBANK', amount: -3000000, balanceAfter: 3546000, status: 'R\u00e9ussi', method: 'Virement bancaire' },
  { id: 'TX-009', date: '20/05/2026', type: 'Paiement', description: 'CMD-2026-0122 \u2014 Ferme Aquacole de Douala', orderId: 'CMD-2026-0122', counterparty: 'Ferme Aquacole de Douala', amount: 700000, balanceAfter: 6546000, status: 'R\u00e9ussi', method: 'MTN MoMo' },
  { id: 'TX-010', date: '15/05/2026', type: 'D\u00e9p\u00f4t', description: 'D\u00e9p\u00f4t carte bancaire ****4242', amount: 5000000, balanceAfter: 5846000, status: 'R\u00e9ussi', method: 'Carte Visa' },
  { id: 'TX-011', date: '10/05/2026', type: 'Paiement', description: 'CMD-2026-0103 \u2014 Huilerie du Cameroun', orderId: 'CMD-2026-0103', counterparty: 'Huilerie du Cameroun', amount: 900000, balanceAfter: 846000, status: 'R\u00e9ussi', method: 'Orange Money' },
  { id: 'TX-012', date: '05/05/2026', type: 'Commission', description: 'Commission AgriLink (3.2%)', amount: -28800, balanceAfter: 846000, status: 'R\u00e9ussi' },
];

export const paymentMethods: PaymentMethod[] = [
  { id: 'pm1', type: 'card', name: 'Visa', number: '**** **** **** 4242', expiry: '12/27', isDefault: true },
  { id: 'pm2', type: 'card', name: 'Mastercard', number: '**** **** **** 8888', expiry: '09/26', isDefault: false },
  { id: 'pm3', type: 'mtn_momo', name: 'MTN MoMo', number: '+237 650 12 34 56', isDefault: false },
  { id: 'pm4', type: 'orange_money', name: 'Orange Money', number: '+237 655 98 76 54', isDefault: false },
];

export const monthlyData = [
  { month: 'Jan', income: 8200000, expenses: 5400000 },
  { month: 'F\u00e9v', income: 9500000, expenses: 6100000 },
  { month: 'Mar', income: 7800000, expenses: 4800000 },
  { month: 'Avr', income: 11200000, expenses: 7200000 },
  { month: 'Mai', income: 13400000, expenses: 8900000 },
  { month: 'Juin', income: 8500000, expenses: 5200000 },
];

export const transactionTypeBreakdown = [
  { name: 'Paiements', value: 25200000, color: '#2E7D32' },
  { name: 'Retraits', value: 8000000, color: '#EF6C00' },
  { name: 'Commissions', value: 764800, color: '#F9A825' },
  { name: 'D\u00e9p\u00f4ts', value: 15000000, color: '#1565C0' },
];

export const depositPresets = [100000, 500000, 1000000, 5000000];
