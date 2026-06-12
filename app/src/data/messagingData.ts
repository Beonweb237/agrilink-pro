export type MessageType = 'text' | 'image' | 'document' | 'quote' | 'order_status';

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  type: MessageType;
  content: string;
  timestamp: string;
  translated?: string;
  originalLang?: 'fr' | 'en';
  fileName?: string;
  fileSize?: string;
  imageUrl?: string;
  quoteData?: {
    product: string;
    quantity: string;
    unitPrice: number;
    total: number;
  };
  orderStatus?: string;
  orderId?: string;
}

export interface Conversation {
  id: string;
  contact: {
    id: string;
    name: string;
    avatar: string;
    role: 'Producteur' | 'Distributeur';
    isOnline: boolean;
    lastSeen?: string;
    reliabilityScore?: number;
    location: string;
    phone?: string;
    email?: string;
  };
  orderContext?: {
    orderId: string;
    product: string;
    amount: number;
    status: string;
  };
  messages: ChatMessage[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isFavorite: boolean;
  sharedDocuments: { name: string; size: string; date: string; type: 'pdf' | 'image' }[];
}

export const conversations: Conversation[] = [
  {
    id: 'conv1',
    contact: {
      id: 'd2',
      name: 'Export Cacao & Co',
      avatar: '/producer-3.jpg',
      role: 'Distributeur',
      isOnline: true,
      reliabilityScore: 94,
      location: 'Douala, Littoral',
      phone: '+237 677 12 34 56',
      email: 'contact@exportcacao.cm',
    },
    orderContext: {
      orderId: 'CMD-2026-0123',
      product: 'Cacao bio UTZ \u2014 5T',
      amount: 16000000,
      status: 'En pr\u00e9paration',
    },
    lastMessage: 'Pouvez-vous faire 2800 FCFA/kg pour 8 tonnes ?',
    lastMessageTime: '14:32',
    unreadCount: 3,
    isFavorite: true,
    messages: [
      { id: 'm1', senderId: 'd2', senderName: 'Export Cacao & Co', type: 'text', content: 'Bonjour, nous sommes int\u00e9ress\u00e9s par votre cacao bio UTZ. Quel est votre meilleur prix pour 5 tonnes ?', timestamp: '2026-05-28T09:15:00' },
      { id: 'm2', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Bonjour ! Pour 5 tonnes de cacao bio UTZ, nous pouvons vous proposer 3200 FCFA/kg.', timestamp: '2026-05-28T09:22:00' },
      { id: 'm3', senderId: 'd2', senderName: 'Export Cacao & Co', type: 'quote', content: 'Pouvez-vous faire 2800 FCFA/kg pour 8 tonnes ?', timestamp: '2026-05-28T10:30:00', quoteData: { product: 'Cacao bio UTZ', quantity: '8000 kg', unitPrice: 2800, total: 22400000 } },
      { id: 'm4', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Pour 8 tonnes, nous pouvons descendre \u00e0 3100 FCFA/kg. C\'est notre meilleur prix en volume.', timestamp: '2026-05-28T11:05:00' },
      { id: 'm5', senderId: 'd2', senderName: 'Export Cacao & Co', type: 'text', content: 'Parfait, nous validons \u00e0 3100 FCFA/kg pour 8 tonnes. Pouvez-vous pr\u00e9parer le devis ?', timestamp: '2026-05-28T11:45:00' },
      { id: 'm6', senderId: 'me', senderName: 'Moi', type: 'document', content: 'Devis_CMD-2026-0123.pdf', timestamp: '2026-05-28T14:00:00', fileName: 'Devis_CMD-2026-0123.pdf', fileSize: '245 Ko' },
      { id: 'm7', senderId: 'd2', senderName: 'Export Cacao & Co', type: 'text', content: 'Devis re\u00e7u, merci ! Nous allons l\'examiner et revenir vers vous rapidement.', timestamp: '2026-05-28T14:32:00' },
      { id: 'm8', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Avez-vous pu consulter le devis ? Nous avons d\'autres demandes en attente.', timestamp: '2026-05-29T10:00:00' },
      { id: 'm9', senderId: 'd2', senderName: 'Export Cacao & Co', type: 'order_status', content: 'Commande CMD-2026-0123 confirm\u00e9e', timestamp: '2026-05-29T16:20:00', orderStatus: 'Confirm\u00e9e', orderId: 'CMD-2026-0123' },
      { id: 'm10', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Excellente nouvelle ! Nous pr\u00e9parons votre commande. Livraison pr\u00e9vue sous 5 jours ouvr\u00e9s.', timestamp: '2026-05-29T16:30:00' },
      { id: 'm11', senderId: 'd2', senderName: 'Export Cacao & Co', type: 'text', content: 'Pouvez-vous faire 2800 FCFA/kg pour 8 tonnes ?', timestamp: '2026-06-01T14:32:00' },
    ],
    sharedDocuments: [
      { name: 'Devis_CMD-2026-0123.pdf', size: '245 Ko', date: '28/05/2026', type: 'pdf' },
      { name: 'Certificat_UTZ_2026.pdf', size: '180 Ko', date: '28/05/2026', type: 'pdf' },
    ],
  },
  {
    id: 'conv2',
    contact: {
      id: 'd4',
      name: 'Afrique Fra\u00eeche Distribution',
      avatar: '/producer-4.jpg',
      role: 'Distributeur',
      isOnline: false,
      lastSeen: '11:20',
      reliabilityScore: 88,
      location: 'Yaound\u00e9, Centre',
      phone: '+237 699 88 77 66',
      email: 'commandes@afriquefraiche.cm',
    },
    orderContext: {
      orderId: 'CMD-2026-0087',
      product: 'Mangue Kent + Avocat Hass',
      amount: 640000,
      status: 'Exp\u00e9di\u00e9e',
    },
    lastMessage: 'La livraison est pr\u00e9vue pour demain, merci !',
    lastMessageTime: '11:15',
    unreadCount: 1,
    isFavorite: false,
    messages: [
      { id: 'm1', senderId: 'd4', senderName: 'Afrique Fra\u00eeche Distribution', type: 'text', content: 'Bonjour, nous avons besoin de 50 cartons de mangue Kent et 30 cartons d\'avocat Hass pour cette semaine.', timestamp: '2026-05-26T08:30:00' },
      { id: 'm2', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Bonjour ! C\'est not\u00e9. Les mangues sont \u00e0 1200 FCFA/carton et les avocats \u00e0 1800 FCFA/carton. Stock disponible.', timestamp: '2026-05-26T09:00:00' },
      { id: 'm3', senderId: 'd4', senderName: 'Afrique Fra\u00eeche Distribution', type: 'quote', content: 'On prend le tout. Pouvez-vous nous faire un prix global ?', timestamp: '2026-05-26T09:45:00', quoteData: { product: 'Mangue Kent + Avocat Hass', quantity: '80 cartons', unitPrice: 8000, total: 640000 } },
      { id: 'm4', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Pour cet ensemble, je vous fais un total de 640 000 FCFA livraison incluse.', timestamp: '2026-05-26T10:15:00' },
      { id: 'm5', senderId: 'd4', senderName: 'Afrique Fra\u00eeche Distribution', type: 'text', content: 'Parfait, envoyez-nous la facture proforma.', timestamp: '2026-05-26T10:30:00' },
      { id: 'm6', senderId: 'me', senderName: 'Moi', type: 'document', content: 'Facture_PF_CMD-2026-0087.pdf', timestamp: '2026-05-26T11:00:00', fileName: 'Facture_PF_CMD-2026-0087.pdf', fileSize: '198 Ko' },
      { id: 'm7', senderId: 'me', senderName: 'Moi', type: 'order_status', content: 'Commande CMD-2026-0087 confirm\u00e9e', timestamp: '2026-05-27T09:00:00', orderStatus: 'Confirm\u00e9e', orderId: 'CMD-2026-0087' },
      { id: 'm8', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Votre commande est en pr\u00e9paration. Nous proc\u00e9dons \u00e0 l\'emballage sous vide pour les avocats.', timestamp: '2026-05-28T14:00:00' },
      { id: 'm9', senderId: 'me', senderName: 'Moi', type: 'order_status', content: 'Commande CMD-2026-0087 exp\u00e9di\u00e9e', timestamp: '2026-05-30T16:00:00', orderStatus: 'Exp\u00e9di\u00e9e', orderId: 'CMD-2026-0087' },
      { id: 'm10', senderId: 'd4', senderName: 'Afrique Fra\u00eeche Distribution', type: 'text', content: 'La livraison est pr\u00e9vue pour demain, merci !', timestamp: '2026-06-01T11:15:00' },
    ],
    sharedDocuments: [
      { name: 'Facture_PF_CMD-2026-0087.pdf', size: '198 Ko', date: '26/05/2026', type: 'pdf' },
    ],
  },
  {
    id: 'conv3',
    contact: {
      id: 'd1',
      name: 'Cameroun Distribution SARL',
      avatar: '/producer-3.jpg',
      role: 'Distributeur',
      isOnline: true,
      reliabilityScore: 96,
      location: 'Douala, Littoral',
      phone: '+237 677 11 22 33',
      email: 'contact@cameroundistribution.cm',
    },
    orderContext: {
      orderId: 'CMD-2026-0103',
      product: 'Huile de palme 1000L',
      amount: 900000,
      status: 'Confirm\u00e9e',
    },
    lastMessage: 'Je confirme la commande de 1000L d\'huile de palme',
    lastMessageTime: 'Hier',
    unreadCount: 0,
    isFavorite: false,
    messages: [
      { id: 'm1', senderId: 'd1', senderName: 'Cameroun Distribution SARL', type: 'text', content: 'Bonjour, nous avons un besoin urgent de 1000L d\'huile de palme raffin\u00e9e pour notre client.', timestamp: '2026-05-30T08:00:00' },
      { id: 'm2', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Bonjour ! Nous avons bien 1000L disponibles. Prix : 850 FCFA/L, soit 850 000 FCFA au total.', timestamp: '2026-05-30T08:30:00' },
      { id: 'm3', senderId: 'd1', senderName: 'Cameroun Distribution SARL', type: 'text', content: 'Le prix convient. Pouvez-vous inclure le transport jusqu\'\u00e0 Douala ?', timestamp: '2026-05-30T09:00:00' },
      { id: 'm4', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Oui, le transport est inclus. Total final : 900 000 FCFA (850 000 FCFA + 50 000 FCFA transport).', timestamp: '2026-05-30T09:30:00' },
      { id: 'm5', senderId: 'd1', senderName: 'Cameroun Distribution SARL', type: 'text', content: 'Je confirme la commande de 1000L d\'huile de palme. Envoyez-moi la facture.', timestamp: '2026-05-30T10:00:00' },
    ],
    sharedDocuments: [],
  },
  {
    id: 'conv4',
    contact: {
      id: 'd5',
      name: 'Bio Afrique Import-Export',
      avatar: '/producer-4.jpg',
      role: 'Distributeur',
      isOnline: false,
      lastSeen: 'Hier',
      reliabilityScore: 91,
      location: 'Yaound\u00e9, Centre',
      phone: '+237 696 33 44 55',
      email: 'bio@bioafrique.cm',
    },
    orderContext: {
      orderId: 'CMD-2026-0042',
      product: 'Caf\u00e9 Arabica 2T',
      amount: 7000000,
      status: 'Livr\u00e9e',
    },
    lastMessage: 'Paiement re\u00e7u, merci beaucoup',
    lastMessageTime: '28/05',
    unreadCount: 0,
    isFavorite: true,
    messages: [
      { id: 'm1', senderId: 'd5', senderName: 'Bio Afrique Import-Export', type: 'text', content: 'Nous cherchons 2 tonnes de caf\u00e9 Arabica de haute qualit\u00e9 pour export.', timestamp: '2026-05-20T10:00:00' },
      { id: 'm2', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Notre caf\u00e9 Arabica Penja Grade A est disponible. 3500 FCFA/kg, certification Bio et Fair Trade.', timestamp: '2026-05-20T11:00:00' },
      { id: 'm3', senderId: 'd5', senderName: 'Bio Afrique Import-Export', type: 'quote', content: 'Nous prenons 2 tonnes \u00e0 ce prix. Merci de nous \u00e9tablir la facture.', timestamp: '2026-05-20T14:00:00', quoteData: { product: 'Caf\u00e9 Arabica Penja', quantity: '2000 kg', unitPrice: 3500, total: 7000000 } },
      { id: 'm4', senderId: 'me', senderName: 'Moi', type: 'order_status', content: 'Commande CMD-2026-0042 confirm\u00e9e', timestamp: '2026-05-21T09:00:00', orderStatus: 'Confirm\u00e9e', orderId: 'CMD-2026-0042' },
      { id: 'm5', senderId: 'me', senderName: 'Moi', type: 'order_status', content: 'Commande CMD-2026-0042 exp\u00e9di\u00e9e', timestamp: '2026-05-25T08:00:00', orderStatus: 'Exp\u00e9di\u00e9e', orderId: 'CMD-2026-0042' },
      { id: 'm6', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Votre commande est arriv\u00e9e \u00e0 destination. Veuillez confirmer la r\u00e9ception.', timestamp: '2026-05-27T10:00:00' },
      { id: 'm7', senderId: 'd5', senderName: 'Bio Afrique Import-Export', type: 'text', content: 'R\u00e9ception confirm\u00e9e. Qualit\u00e9 impeccable comme d\'habitude.', timestamp: '2026-05-27T12:00:00' },
      { id: 'm8', senderId: 'd5', senderName: 'Bio Afrique Import-Export', type: 'text', content: 'Paiement effectu\u00e9. V\u00e9rifiez votre portefeuille.', timestamp: '2026-05-28T09:00:00' },
      { id: 'm9', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Paiement re\u00e7u, merci beaucoup !', timestamp: '2026-05-28T10:00:00' },
    ],
    sharedDocuments: [
      { name: 'Facture_CMD-2026-0042.pdf', size: '210 Ko', date: '21/05/2026', type: 'pdf' },
      { name: 'Certif_Bio_2026.pdf', size: '320 Ko', date: '21/05/2026', type: 'pdf' },
      { name: 'Photo_cafe.jpg', size: '1.2 Mo', date: '25/05/2026', type: 'image' },
    ],
  },
  {
    id: 'conv5',
    contact: {
      id: 'p11',
      name: 'C\u00e9r\u00e9ales Nord SA',
      avatar: '/producer-1.jpg',
      role: 'Producteur',
      isOnline: true,
      reliabilityScore: 93,
      location: '\u00c9d\u00e9a, Littoral',
      phone: '+237 677 55 66 77',
      email: 'contact@cerealesnord.cm',
    },
    orderContext: {
      orderId: 'CMD-2026-0115',
      product: 'Ma\u00efs 10T + Haricot 2T',
      amount: 5200000,
      status: 'En n\u00e9gociation',
    },
    lastMessage: 'N\u00e9gociation possible sur le ma\u00efs ?',
    lastMessageTime: '30/05',
    unreadCount: 2,
    isFavorite: false,
    messages: [
      { id: 'm1', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Bonjour, nous sommes int\u00e9ress\u00e9s par votre ma\u00efs et haricot. Quels sont vos prix actuels ?', timestamp: '2026-05-29T09:00:00' },
      { id: 'm2', senderId: 'p11', senderName: 'C\u00e9r\u00e9ales Nord SA', type: 'text', content: 'Bonjour ! Ma\u00efs : 320 FCFA/sac 50kg, Haricot : 580 FCFA/sac 50kg. Prix d\u00e9part exploitation.', timestamp: '2026-05-29T10:00:00' },
      { id: 'm3', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Nous avons besoin de 10 tonnes de ma\u00efs et 2 tonnes de haricot. N\u00e9gociation possible sur le ma\u00efs ?', timestamp: '2026-05-30T08:00:00' },
      { id: 'm4', senderId: 'p11', senderName: 'C\u00e9r\u00e9ales Nord SA', type: 'quote', content: 'Pour 10T de ma\u00efs et 2T de haricot, je peux vous faire un prix global.', timestamp: '2026-05-30T09:30:00', quoteData: { product: 'Ma\u00efs + Haricot', quantity: '12 tonnes', unitPrice: 433333, total: 5200000 } },
      { id: 'm5', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Le prix du ma\u00efs nous semble encore un peu \u00e9lev\u00e9. Pouvez-vous descendre \u00e0 300 FCFA/sac ?', timestamp: '2026-05-30T11:00:00' },
    ],
    sharedDocuments: [],
  },
  {
    id: 'conv6',
    contact: {
      id: 'p1',
      name: 'Coop\u00e9rative du Haut-Penja',
      avatar: '/producer-1.jpg',
      role: 'Producteur',
      isOnline: false,
      lastSeen: '2h',
      reliabilityScore: 96,
      location: 'Penja, Ouest',
      phone: '+237 699 00 11 22',
      email: 'coop@hautpenja.cm',
    },
    lastMessage: 'Nouveau stock de caf\u00e9 Arabica disponible',
    lastMessageTime: '15/05',
    unreadCount: 0,
    isFavorite: false,
    messages: [
      { id: 'm1', senderId: 'p1', senderName: 'Coop\u00e9rative du Haut-Penja', type: 'text', content: 'Bonjour ! Nouveau stock de caf\u00e9 Arabica disponible. R\u00e9colte 2026, traitement lav\u00e9.', timestamp: '2026-05-15T08:00:00' },
      { id: 'm2', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Excellente nouvelle ! Quelle quantit\u00e9 avez-vous et \u00e0 quel prix ?', timestamp: '2026-05-15T09:00:00' },
      { id: 'm3', senderId: 'p1', senderName: 'Coop\u00e9rative du Haut-Penja', type: 'text', content: '2000 kg disponibles \u00e0 3500 FCFA/kg. Certifications Bio et Fair Trade \u00e0 jour.', timestamp: '2026-05-15T10:00:00' },
      { id: 'm4', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Merci, nous allons \u00e9tudier cela et revenir vers vous rapidement.', timestamp: '2026-05-15T11:00:00' },
    ],
    sharedDocuments: [],
  },
  {
    id: 'conv7',
    contact: {
      id: 'p6',
      name: 'Soci\u00e9t\u00e9 des Palmiers du Littoral',
      avatar: '/producer-3.jpg',
      role: 'Producteur',
      isOnline: false,
      lastSeen: '1h',
      reliabilityScore: 90,
      location: 'Douala, Littoral',
      phone: '+237 677 33 44 55',
      email: 'spl@palmierslittoral.cm',
    },
    lastMessage: 'Facture proforma envoy\u00e9e',
    lastMessageTime: '29/05',
    unreadCount: 0,
    isFavorite: false,
    messages: [
      { id: 'm1', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Bonjour, nous avons besoin d\'un devis pour 500L d\'huile de palme.', timestamp: '2026-05-28T10:00:00' },
      { id: 'm2', senderId: 'p6', senderName: 'Soci\u00e9t\u00e9 des Palmiers du Littoral', type: 'text', content: 'Bonjour, c\'est not\u00e9. Nous pr\u00e9parons le devis et vous l\'envoyons sous peu.', timestamp: '2026-05-28T11:00:00' },
      { id: 'm3', senderId: 'p6', senderName: 'Soci\u00e9t\u00e9 des Palmiers du Littoral', type: 'document', content: 'Proforma_Huile_500L.pdf', timestamp: '2026-05-29T14:00:00', fileName: 'Proforma_Huile_500L.pdf', fileSize: '175 Ko' },
      { id: 'm4', senderId: 'p6', senderName: 'Soci\u00e9t\u00e9 des Palmiers du Littoral', type: 'text', content: 'Facture proforma envoy\u00e9e. Prix valable 15 jours.', timestamp: '2026-05-29T14:05:00' },
    ],
    sharedDocuments: [
      { name: 'Proforma_Huile_500L.pdf', size: '175 Ko', date: '29/05/2026', type: 'pdf' },
    ],
  },
  {
    id: 'conv8',
    contact: {
      id: 'd6',
      name: 'Cha\u00eene du Froid Cameroun',
      avatar: '/producer-3.jpg',
      role: 'Distributeur',
      isOnline: true,
      reliabilityScore: 89,
      location: 'Douala, Littoral',
      phone: '+237 677 77 88 99',
      email: 'logistique@chainefroid.cm',
    },
    lastMessage: 'Probl\u00e8me de livraison sur la derni\u00e8re commande',
    lastMessageTime: '31/05',
    unreadCount: 1,
    isFavorite: false,
    messages: [
      { id: 'm1', senderId: 'd6', senderName: 'Cha\u00eene du Froid Cameroun', type: 'text', content: 'Bonjour, nous avons un probl\u00e8me de livraison sur la derni\u00e8re commande. Le camion est en panne \u00e0 Bafoussam.', timestamp: '2026-05-31T07:00:00' },
      { id: 'm2', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Oh non ! Quelle est la marchandise concern\u00e9e et quand pensez-vous pouvoir repartir ?', timestamp: '2026-05-31T08:00:00' },
      { id: 'm3', senderId: 'd6', senderName: 'Cha\u00eene du Froid Cameroun', type: 'text', content: 'C\'est la livraison de poulets. Le r\u00e9parateur arrive ce matin. On devrait repartir dans 2h.', timestamp: '2026-05-31T08:30:00' },
      { id: 'm4', senderId: 'me', senderName: 'Moi', type: 'text', content: 'D\'accord, merci pour l\'info. Veuillez nous tenir au courant d\u00e8s que le camion repart.', timestamp: '2026-05-31T09:00:00' },
    ],
    sharedDocuments: [],
  },
  {
    id: 'conv9',
    contact: {
      id: 'p5',
      name: 'Ferme Avicole Nkono',
      avatar: '/producer-3.jpg',
      role: 'Producteur',
      isOnline: false,
      lastSeen: '3h',
      reliabilityScore: 94,
      location: 'Yaound\u00e9, Centre',
      phone: '+237 699 44 55 66',
      email: 'contact@fermenkono.cm',
    },
    lastMessage: 'Nouveau stock de poulets disponible, 3500 FCFA/carton',
    lastMessageTime: '27/05',
    unreadCount: 0,
    isFavorite: false,
    messages: [
      { id: 'm1', senderId: 'p5', senderName: 'Ferme Avicole Nkono', type: 'text', content: 'Bonjour ! Nouveau stock de poulets disponible. 3500 FCFA/carton de 12kg.', timestamp: '2026-05-27T07:00:00' },
      { id: 'm2', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Merci pour l\'info. Nous allons passer commande prochainement.', timestamp: '2026-05-27T09:00:00' },
    ],
    sharedDocuments: [],
  },
  {
    id: 'conv10',
    contact: {
      id: 'p13',
      name: 'Ferme Aquacole de Douala',
      avatar: '/producer-3.jpg',
      role: 'Producteur',
      isOnline: true,
      reliabilityScore: 95,
      location: 'Douala, Littoral',
      phone: '+237 677 22 33 44',
      email: 'aquakribi@ferme-aqua.cm',
    },
    orderContext: {
      orderId: 'CMD-2026-0122',
      product: 'Tilapia + Crevettes',
      amount: 950000,
      status: 'Confirm\u00e9e',
    },
    lastMessage: 'Commande confirm\u00e9e, nous pr\u00e9parons l\'emballage',
    lastMessageTime: '26/05',
    unreadCount: 0,
    isFavorite: true,
    messages: [
      { id: 'm1', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Bonjour, nous avons besoin de 200kg de tilapia et 50kg de crevettes.', timestamp: '2026-05-25T10:00:00' },
      { id: 'm2', senderId: 'p13', senderName: 'Ferme Aquacole de Douala', type: 'text', content: 'Bonjour ! Tilapia \u00e0 2500 FCFA/kg, crevettes \u00e0 4000 FCFA/kg. Stock disponible.', timestamp: '2026-05-25T11:00:00' },
      { id: 'm3', senderId: 'me', senderName: 'Moi', type: 'quote', content: 'Ok pour ces prix. Total : 700 000 FCFA tilapia + 200 000 FCFA crevettes.', timestamp: '2026-05-25T12:00:00', quoteData: { product: 'Tilapia + Crevettes', quantity: '250 kg', unitPrice: 3800, total: 950000 } },
      { id: 'm4', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Ajoutez 50 000 FCFA pour le transport. Total : 950 000 FCFA.', timestamp: '2026-05-25T13:00:00' },
      { id: 'm5', senderId: 'p13', senderName: 'Ferme Aquacole de Douala', type: 'order_status', content: 'Commande CMD-2026-0122 confirm\u00e9e', timestamp: '2026-05-26T08:00:00', orderStatus: 'Confirm\u00e9e', orderId: 'CMD-2026-0122' },
      { id: 'm6', senderId: 'p13', senderName: 'Ferme Aquacole de Douala', type: 'text', content: 'Commande confirm\u00e9e, nous pr\u00e9parons l\'emballage sous glace.', timestamp: '2026-05-26T08:30:00' },
    ],
    sharedDocuments: [
      { name: 'Devis_CMD-2026-0122.pdf', size: '156 Ko', date: '25/05/2026', type: 'pdf' },
    ],
  },
  {
    id: 'conv11',
    contact: {
      id: 'p9',
      name: 'Cacaoy\u00e8res de Mbanga',
      avatar: '/producer-1.jpg',
      role: 'Producteur',
      isOnline: false,
      lastSeen: '5h',
      reliabilityScore: 97,
      location: 'Mbanga, Littoral',
      phone: '+237 677 66 77 88',
      email: 'contact@cacaoyeres-mbanga.cm',
    },
    lastMessage: 'Les f\u00e8ves sont pr\u00eates, attente de votre confirmation',
    lastMessageTime: '25/05',
    unreadCount: 0,
    isFavorite: false,
    messages: [
      { id: 'm1', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Avez-vous des f\u00e8ves de cacao ferment\u00e9es disponibles ?', timestamp: '2026-05-24T10:00:00' },
      { id: 'm2', senderId: 'p9', senderName: 'Cacaoy\u00e8res de Mbanga', type: 'text', content: 'Oui, nous avons 3 tonnes disponibles. 2800 FCFA/kg, certifications Bio et UTZ.', timestamp: '2026-05-24T11:00:00' },
      { id: 'm3', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Parfait, nous prenons 2 tonnes. Merci de pr\u00e9parer la commande.', timestamp: '2026-05-24T12:00:00' },
      { id: 'm4', senderId: 'p9', senderName: 'Cacaoy\u00e8res de Mbanga', type: 'text', content: 'Les f\u00e8ves sont pr\u00eates, attente de votre confirmation pour l\'exp\u00e9dition.', timestamp: '2026-05-25T09:00:00' },
    ],
    sharedDocuments: [],
  },
  {
    id: 'conv12',
    contact: {
      id: 'd3',
      name: 'MBOA Trade',
      avatar: '/producer-4.jpg',
      role: 'Distributeur',
      isOnline: false,
      lastSeen: '1j',
      reliabilityScore: 92,
      location: 'Bafoussam, Ouest',
      phone: '+237 699 55 44 33',
      email: 'contact@mboatrade.cm',
    },
    lastMessage: 'Merci pour la collaboration',
    lastMessageTime: '20/05',
    unreadCount: 0,
    isFavorite: false,
    messages: [
      { id: 'm1', senderId: 'd3', senderName: 'MBOA Trade', type: 'text', content: 'Bonjour, nous cherchons un fournisseur r\u00e9gulier de manioc et d\'igname.', timestamp: '2026-05-18T09:00:00' },
      { id: 'm2', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Bonjour ! Nous pouvons vous fournir du manioc \u00e0 180 FCFA/50kg et de l\'igname \u00e0 400 FCFA/50kg.', timestamp: '2026-05-18T10:00:00' },
      { id: 'm3', senderId: 'd3', senderName: 'MBOA Trade', type: 'text', content: 'Les prix nous conviennent. Pouvez-vous livrer \u00e0 Bafoussam ?', timestamp: '2026-05-18T11:00:00' },
      { id: 'm4', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Oui, livraison possible \u00e0 Bafoussam. D\u00e9lai : 3 jours ouvr\u00e9s.', timestamp: '2026-05-18T12:00:00' },
      { id: 'm5', senderId: 'd3', senderName: 'MBOA Trade', type: 'text', content: 'Parfait, nous allons vous envoyer une premi\u00e8re commande test.', timestamp: '2026-05-18T13:00:00' },
      { id: 'm6', senderId: 'me', senderName: 'Moi', type: 'text', content: 'Merci pour la collaboration. Nous attendons votre commande.', timestamp: '2026-05-20T10:00:00' },
    ],
    sharedDocuments: [],
  },
];

export const quickReplies = [
  'Proposer un prix',
  'Envoyer devis',
  'Confirmer livraison',
  'Prix n\u00e9gociable ?',
  'Stock disponible ?',
  'D\u00e9lai de livraison ?',
];
