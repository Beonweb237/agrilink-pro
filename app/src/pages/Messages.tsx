import { useState, useRef, useEffect, useCallback, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Send, Paperclip, Smile, Phone, Info, ChevronLeft,
  Shield, FileText, Download, CheckCircle, DollarSign, Package,
  MapPin, Mail, Eye, Pin, Archive, Ban, Languages, CheckCheck
} from 'lucide-react';
import { format } from 'date-fns';
import { conversations as initialConversations, quickReplies } from '@/data/messagingData';
import type { Conversation, ChatMessage } from '@/data/messagingData';

type FilterTab = 'Tous' | 'Non lus' | 'Favoris';

/* \u2500\u2500\u2500 Helpers \u2500\u2500\u2500 */
const formatTime = (ts: string) => {
  try {
    return format(new Date(ts), 'HH:mm');
  } catch {
    return ts;
  }
};

const emojis = ['\ud83d\ude00','\ud83d\ude02','\ud83e\udd70','\ud83d\ude0e','\ud83e\udd14','\ud83d\udc4d','\ud83d\udc4e','\ud83c\udf89','\ud83d\udd25','\u2764\ufe0f','\ud83d\udc4f','\ud83d\ude4f','\ud83d\udcaa','\u2705','\u274c','\ud83d\ude80','\ud83d\udcb0','\ud83d\udce6','\ud83c\udf3e','\ud83d\ude9a'];

/* \u2500\u2500\u2500 TypingIndicator (isolated) \u2500\u2500\u2500 */
const TypingIndicator = memo(function TypingIndicator({ name }: { name: string }) {
  return (
    <div className="flex items-end gap-2 px-4 py-2">
      <div className="bg-[#F5F5F0] rounded-[16px] rounded-bl-none px-4 py-3">
        <div className="flex items-center gap-1 mb-1">
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full bg-[#BDBDB5] inline-block"
              animate={{ scale: [1, 0.4, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
        <span className="text-[12px] text-[#75756B]">{name} est en train d'\u00e9crire...</span>
      </div>
    </div>
  );
});

/* \u2500\u2500\u2500 MessageBubble \u2500\u2500\u2500 */
function MessageBubble({
  msg,
  isMe,
}: {
  msg: ChatMessage;
  isMe: boolean;
}) {
  const [showTranslated, setShowTranslated] = useState(false);
  const translateLang = 'en';
  const getTranslation = (text: string, _lang: string) => `[EN] ${text}`;

  return (
    <motion.div
      initial={{ opacity: 0, x: isMe ? 30 : -30, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className={`flex ${isMe ? 'justify-end' : 'justify-start'} px-2 py-1`}
    >
      <div className="max-w-[70%]">
        {/* Text Message */}
        {msg.type === 'text' && (
          <div
            className={`px-4 py-2.5 text-[14px] leading-relaxed ${
              isMe
                ? 'bg-[#2E7D32] text-white rounded-[16px] rounded-br-[4px]'
                : 'bg-[#F5F5F0] text-[#1A1A14] rounded-[16px] rounded-bl-[4px]'
            }`}
          >
            <p>{msg.content}</p>
            {!isMe && (
              <>
                {showTranslated && (
                  <p className={`mt-1 text-[12px] italic ${isMe ? 'text-white/70' : 'text-[#1565C0]'}`}>
                    {getTranslation(msg.content, translateLang)}
                  </p>
                )}
                <button
                  onClick={() => setShowTranslated(!showTranslated)}
                  className={`mt-1 text-[11px] flex items-center gap-1 ${isMe ? 'text-white/60 hover:text-white' : 'text-[#75756B] hover:text-[#1565C0]'}`}
                >
                  <Languages className="w-3 h-3" />
                  {showTranslated ? 'Masquer' : 'Traduire'}
                </button>
              </>
            )}
            <span className={`block mt-1 text-[11px] ${isMe ? 'text-white/60' : 'text-[#BDBDB5]'}`}>
              {formatTime(msg.timestamp)}
              {isMe && <CheckCheck className="inline w-3 h-3 ml-1" />}
            </span>
          </div>
        )}

        {/* Document Message */}
        {msg.type === 'document' && (
          <div className={`px-4 py-3 bg-white border border-[#EEEEEA] rounded-[10px] shadow-xs ${isMe ? 'ml-auto' : ''}`}>
            <div className="flex items-center gap-3">
              <FileText className="w-10 h-10 text-[#D32F2F]" />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-[#42423A] truncate">{msg.fileName}</p>
                <p className="text-[11px] text-[#75756B]">{msg.fileSize}</p>
              </div>
              <button className="p-2 text-[#75756B] hover:text-[#2E7D32] hover:bg-[#E8F5E9] rounded-full transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
            <span className={`block mt-2 text-[11px] ${isMe ? 'text-[#BDBDB5] text-right' : 'text-[#BDBDB5]'}`}>
              {formatTime(msg.timestamp)}
            </span>
          </div>
        )}

        {/* Order Status Message */}
        {msg.type === 'order_status' && (
          <div className="flex justify-center my-2">
            <div className="bg-[#E3F2FD] px-4 py-2 rounded-[10px] flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#388E3C]" />
              <span className="text-[13px] text-[#1565C0] font-medium">{msg.content}</span>
            </div>
          </div>
        )}

        {/* Quote/Price Message */}
        {msg.type === 'quote' && msg.quoteData && (
          <div className={`bg-white border border-[#EEEEEA] rounded-[16px] shadow-xs overflow-hidden ${isMe ? 'ml-auto' : ''}`}>
            <div className="px-4 py-2 bg-[#E8F5E9] border-b border-[#EEEEEA]">
              <span className="text-[12px] font-semibold text-[#2E7D32] flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5" /> Devis propos\u00e9
              </span>
            </div>
            <div className="p-4 space-y-2">
              <div className="flex justify-between text-[13px]">
                <span className="text-[#75756B]">Produit</span>
                <span className="font-medium text-[#42423A]">{msg.quoteData.product}</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-[#75756B]">Quantit\u00e9</span>
                <span className="font-medium text-[#42423A]">{msg.quoteData.quantity}</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-[#75756B]">Prix unitaire</span>
                <span className="font-medium text-[#42423A]">{msg.quoteData.unitPrice.toLocaleString()} FCFA</span>
              </div>
              <div className="border-t border-[#EEEEEA] pt-2 flex justify-between text-[14px] font-semibold">
                <span className="text-[#1A1A14]">Total</span>
                <span className="text-[#2E7D32]">{msg.quoteData.total.toLocaleString()} FCFA</span>
              </div>
              {!isMe && (
                <div className="flex gap-2 pt-2">
                  <button className="flex-1 py-2 bg-[#2E7D32] text-white text-[12px] font-semibold rounded-[6px] hover:bg-[#1B5E20] transition-colors">
                    Accepter
                  </button>
                  <button className="flex-1 py-2 border border-[#EEEEEA] text-[#42423A] text-[12px] font-semibold rounded-[6px] hover:bg-[#F5F5F0] transition-colors">
                    Contre-proposer
                  </button>
                </div>
              )}
            </div>
            <span className={`block px-4 pb-2 text-[11px] ${isMe ? 'text-[#BDBDB5] text-right' : 'text-[#BDBDB5]'}`}>
              {formatTime(msg.timestamp)}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* \u2500\u2500\u2500 Main Component \u2500\u2500\u2500 */
export default function Messages() {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [selectedId, setSelectedId] = useState<string>('conv1');
  const [filterTab, setFilterTab] = useState<FilterTab>('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const selected = conversations.find(c => c.id === selectedId) || conversations[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selected.messages, isTyping]);

  useEffect(() => {
    if (!selected.contact.isOnline) return;
    const timer = setTimeout(() => setIsTyping(true), 3000);
    const hideTimer = setTimeout(() => setIsTyping(false), 6000);
    return () => { clearTimeout(timer); clearTimeout(hideTimer); };
  }, [selectedId, selected.contact.isOnline]);

  const filtered = conversations.filter(c => {
    if (filterTab === 'Non lus') return c.unreadCount > 0;
    if (filterTab === 'Favoris') return c.isFavorite;
    return true;
  }).filter(c =>
    searchQuery === '' ||
    c.contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSend = useCallback(() => {
    if (!messageInput.trim()) return;
    const newMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      senderId: 'me',
      senderName: 'Moi',
      type: 'text',
      content: messageInput.trim(),
      timestamp: new Date().toISOString(),
    };
    setConversations(prev => prev.map(c =>
      c.id === selectedId
        ? { ...c, messages: [...c.messages, newMsg], lastMessage: newMsg.content, lastMessageTime: format(new Date(), 'HH:mm') }
        : c
    ));
    setMessageInput('');
  }, [messageInput, selectedId]);

  const handleQuickReply = useCallback((text: string) => {
    setMessageInput(prev => prev ? `${prev} ${text.toLowerCase()}` : text);
    inputRef.current?.focus();
  }, []);

  const handleSelectConversation = useCallback((id: string) => {
    setSelectedId(id);
    setShowMobileChat(true);
    setConversations(prev => prev.map(c =>
      c.id === id ? { ...c, unreadCount: 0 } : c
    ));
  }, []);

  return (
    <div className="min-h-[100dvh] pt-[72px] bg-[#FAFAF5] flex">
      {/* \u2501\u2501\u2501 LEFT PANEL \u2501\u2501\u2501 */}
      <div className={`${showMobileChat ? 'hidden md:flex' : 'flex'} w-full md:w-[300px] lg:w-[320px] flex-col border-r border-[#EEEEEA] bg-white`}>
        <div className="p-4 border-b border-[#EEEEEA]">
          <h1 className="font-display font-bold text-[24px] text-[#1A1A14] mb-3">Messages</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#BDBDB5]" />
            <input
              type="text"
              placeholder="Rechercher une conversation..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[14px] focus:outline-none focus:border-[#2E7D32] focus:ring-1 focus:ring-[#2E7D32]/10"
            />
          </div>
        </div>

        <div className="flex gap-1 px-4 py-3 border-b border-[#EEEEEA]">
          {(['Tous', 'Non lus', 'Favoris'] as FilterTab[]).map(tab => (
            <button
              key={tab}
              onClick={() => setFilterTab(tab)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold transition-all duration-200 ${
                filterTab === tab
                  ? 'bg-[#2E7D32] text-white'
                  : 'bg-[#F5F5F0] text-[#75756B] hover:bg-[#E8F5E9] hover:text-[#2E7D32]'
              }`}
            >
              {tab === 'Tous' ? `Tous (${conversations.length})` : tab === 'Non lus' ? `Non lus (${conversations.filter(c => c.unreadCount > 0).length})` : `Favoris (${conversations.filter(c => c.isFavorite).length})`}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto">
          <AnimatePresence>
            {filtered.map((conv, idx) => (
              <motion.button
                key={conv.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                onClick={() => handleSelectConversation(conv.id)}
                className={`w-full flex items-start gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-[#E8F5E9] border-b border-[#EEEEEA]/50 ${
                  selectedId === conv.id ? 'bg-[#E8F5E9] border-l-[3px] border-l-[#2E7D32]' : 'border-l-[3px] border-l-transparent'
                } ${conv.unreadCount > 0 ? 'bg-[#E3F2FD]' : ''}`}
              >
                <div className="relative shrink-0 self-start">
                  <img src={conv.contact.avatar} alt={conv.contact.name} className="w-12 h-12 rounded-full object-cover" />
                  {conv.contact.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#388E3C] border-2 border-white rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[14px] font-semibold truncate ${conv.unreadCount > 0 ? 'text-[#1A1A14]' : 'text-[#42423A]'}`}>
                      {conv.contact.name}
                    </span>
                    <span className="text-[11px] text-[#BDBDB5] shrink-0 font-mono">{conv.lastMessageTime}</span>
                  </div>
                  <p className={`text-[13px] truncate mt-0.5 ${conv.unreadCount > 0 ? 'text-[#42423A]' : 'text-[#75756B]'}`}>
                    {conv.lastMessage}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    {conv.orderContext && (
                      <span className="inline-flex items-center gap-1 text-[11px] bg-[#E3F2FD] text-[#1565C0] px-2 py-0.5 rounded-[6px] font-mono">
                        <Package className="w-3 h-3" />
                        {conv.orderContext.orderId}
                      </span>
                    )}
                    {conv.unreadCount > 0 && (
                      <span className="ml-auto w-5 h-5 rounded-full bg-[#1565C0] text-white text-[11px] font-bold flex items-center justify-center">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* \u2501\u2501\u2501 CENTER PANEL \u2501\u2501\u2501 */}
      <div className={`${showMobileChat ? 'flex' : 'hidden md:flex'} flex-1 flex-col bg-[#FAFAF5]`}>
        {/* Chat Header */}
        <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-[#EEEEEA]">
          <button className="md:hidden p-1 text-[#75756B] hover:text-[#1A1A14]" onClick={() => setShowMobileChat(false)}>
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="relative">
            <img src={selected.contact.avatar} alt={selected.contact.name} className="w-9 h-9 rounded-full object-cover" />
            {selected.contact.isOnline && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#388E3C] border-2 border-white rounded-full" />}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-[14px] font-semibold text-[#1A1A14] truncate">{selected.contact.name}</h2>
            <p className="text-[12px] text-[#75756B]">
              {selected.contact.isOnline ? 'En ligne' : selected.contact.lastSeen ? `Vu il y a ${selected.contact.lastSeen}` : 'Hors ligne'}
            </p>
          </div>
          {selected.orderContext && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#E3F2FD] rounded-[10px] mr-2">
              <span className="text-[11px] font-mono text-[#1565C0] font-semibold">{selected.orderContext.orderId}</span>
              <span className="text-[11px] text-[#75756B]">{selected.orderContext.product}</span>
              <span className="text-[11px] font-semibold text-[#1A1A14]">{(selected.orderContext.amount / 1000000).toFixed(1)}M FCFA</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <button className="p-2 text-[#75756B] hover:text-[#2E7D32] hover:bg-[#E8F5E9] rounded-full transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 text-[#75756B] hover:text-[#2E7D32] hover:bg-[#E8F5E9] rounded-full transition-colors" onClick={() => setShowRightPanel(!showRightPanel)}>
              <Info className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
          <AnimatePresence initial={false}>
            {selected.messages.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} isMe={msg.senderId === 'me'} />
            ))}
          </AnimatePresence>
          {isTyping && selected.contact.isOnline && (
            <TypingIndicator name={selected.contact.name.split(' ')[0]} />
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        <div className="px-4 py-2 flex flex-wrap gap-2 bg-white border-t border-[#EEEEEA]">
          {quickReplies.slice(0, 4).map(qr => (
            <button
              key={qr}
              onClick={() => handleQuickReply(qr)}
              className="px-3 py-1.5 text-[12px] bg-[#F5F5F0] text-[#42423A] rounded-full hover:bg-[#E8F5E9] hover:text-[#2E7D32] transition-colors border border-[#EEEEEA]"
            >
              {qr}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="px-4 py-3 bg-white border-t border-[#EEEEEA]">
          <div className="flex items-end gap-2">
            <button className="p-2 text-[#75756B] hover:text-[#2E7D32] hover:bg-[#E8F5E9] rounded-full transition-colors shrink-0">
              <Paperclip className="w-5 h-5" />
            </button>
            <div className="relative flex-1">
              <textarea
                ref={inputRef}
                value={messageInput}
                onChange={e => setMessageInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder="\u00c9crivez un message..."
                rows={1}
                className="w-full px-4 py-2.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-full text-[14px] resize-none focus:outline-none focus:border-[#2E7D32] focus:ring-1 focus:ring-[#2E7D32]/10 max-h-[120px]"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#75756B] hover:text-[#F9A825] transition-colors" onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
                <Smile className="w-5 h-5" />
              </button>
              <AnimatePresence>
                {showEmojiPicker && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-12 right-0 bg-white border border-[#EEEEEA] rounded-[16px] shadow-lg p-3 grid grid-cols-5 gap-2 z-50"
                  >
                    {emojis.map(e => (
                      <button key={e} onClick={() => { setMessageInput(prev => prev + e); setShowEmojiPicker(false); }} className="text-xl hover:bg-[#E8F5E9] rounded p-1 transition-colors">{e}</button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button
              onClick={handleSend}
              disabled={!messageInput.trim()}
              className={`p-3 rounded-full transition-all duration-200 shrink-0 ${
                messageInput.trim() ? 'bg-[#2E7D32] text-white hover:bg-[#1B5E20] hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)]' : 'bg-[#EEEEEA] text-[#BDBDB5]'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* \u2501\u2501\u2501 RIGHT PANEL \u2501\u2501\u2501 */}
      <AnimatePresence>
        {showRightPanel && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 300, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="hidden lg:flex flex-col border-l border-[#EEEEEA] bg-white overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto">
              {/* Contact Profile */}
              <div className="flex flex-col items-center p-6 border-b border-[#EEEEEA]">
                <div className="relative mb-3">
                  <img src={selected.contact.avatar} alt={selected.contact.name} className="w-[72px] h-[72px] rounded-full object-cover" />
                  {selected.contact.isOnline && <span className="absolute bottom-1 right-1 w-4 h-4 bg-[#388E3C] border-2 border-white rounded-full" />}
                </div>
                <h3 className="text-[20px] font-semibold text-[#1A1A14] text-center">{selected.contact.name}</h3>
                <span className={`mt-1 px-3 py-1 rounded-full text-[11px] font-semibold ${selected.contact.role === 'Producteur' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#E3F2FD] text-[#1565C0]'}`}>
                  {selected.contact.role}
                </span>
                {selected.contact.reliabilityScore && (
                  <div className="flex items-center gap-1 mt-2">
                    <Shield className="w-4 h-4 text-[#2E7D32]" />
                    <span className="text-[13px] font-semibold text-[#2E7D32]">{selected.contact.reliabilityScore}%</span>
                    <span className="text-[11px] text-[#75756B]">Fiabilit\u00e9</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 mt-2 text-[13px] text-[#75756B]">
                  <MapPin className="w-4 h-4" />{selected.contact.location}
                </div>
                {selected.contact.phone && (
                  <div className="flex items-center gap-1.5 mt-1 text-[13px] text-[#75756B]">
                    <Phone className="w-4 h-4" />{selected.contact.phone}
                  </div>
                )}
                {selected.contact.email && (
                  <div className="flex items-center gap-1.5 mt-1 text-[13px] text-[#75756B]">
                    <Mail className="w-4 h-4" />
                    <span className="truncate max-w-[200px]">{selected.contact.email}</span>
                  </div>
                )}
                <button className="mt-3 text-[13px] text-[#2E7D32] font-medium hover:underline">Voir le profil</button>
              </div>

              {/* Order Context */}
              {selected.orderContext && (
                <div className="p-4 border-b border-[#EEEEEA]">
                  <h4 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-3">Commande li\u00e9e</h4>
                  <div className="bg-[#E3F2FD] rounded-[10px] p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[12px] font-mono font-semibold text-[#1565C0]">{selected.orderContext.orderId}</span>
                      <span className="text-[12px] font-semibold text-[#1A1A14]">{(selected.orderContext.amount / 1000000).toFixed(1)}M FCFA</span>
                    </div>
                    <p className="text-[13px] text-[#42423A] mb-2">{selected.orderContext.product}</p>
                    <span className="inline-flex items-center gap-1 text-[11px] px-2 py-1 rounded-[6px] bg-[#E8F5E9] text-[#2E7D32] font-semibold">
                      <CheckCircle className="w-3 h-3" />{selected.orderContext.status}
                    </span>
                  </div>
                </div>
              )}

              {/* Shared Documents */}
              {selected.sharedDocuments.length > 0 && (
                <div className="p-4 border-b border-[#EEEEEA]">
                  <h4 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-3">Documents partag\u00e9s</h4>
                  <div className="space-y-2">
                    {selected.sharedDocuments.map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 rounded-[10px] hover:bg-[#F5F5F0] transition-colors">
                        {doc.type === 'pdf' ? <FileText className="w-8 h-8 text-[#D32F2F]" /> : <img src="" alt="" className="w-8 h-8" />}
                        <div className="flex-1 min-w-0">
                          <p className="text-[12px] font-medium text-[#42423A] truncate">{doc.name}</p>
                          <p className="text-[11px] text-[#75756B]">{doc.size} \u00b7 {doc.date}</p>
                        </div>
                        <button className="p-1 text-[#75756B] hover:text-[#2E7D32]"><Download className="w-4 h-4" /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="p-4 space-y-1">
                <h4 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-2">Actions</h4>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-[#42423A] hover:bg-[#F5F5F0] rounded-[10px] transition-colors text-left">
                  <Eye className="w-4 h-4" /> Marquer comme non lu
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-[#42423A] hover:bg-[#F5F5F0] rounded-[10px] transition-colors text-left">
                  <Pin className="w-4 h-4" /> \u00c9pingler la conversation
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-[#42423A] hover:bg-[#F5F5F0] rounded-[10px] transition-colors text-left">
                  <Archive className="w-4 h-4" /> Archiver
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-[#D32F2F] hover:bg-[#FFEBEE] rounded-[10px] transition-colors text-left">
                  <Ban className="w-4 h-4" /> Bloquer l'utilisateur
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
