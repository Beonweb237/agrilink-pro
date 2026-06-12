import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wallet as WalletIcon, Upload, Download, CreditCard, Smartphone,
  CheckCircle, ShieldCheck, X,
  Plus, Trash2, ChevronLeft, FileText, Clock,
  TrendingUp, TrendingDown
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, Legend
} from 'recharts';
import {
  producerStats, distributorStats, transactions as initialTransactions,
  paymentMethods as initialPaymentMethods, monthlyData, transactionTypeBreakdown, depositPresets
} from '@/data/walletData';
import type { Transaction, PaymentMethod } from '@/data/walletData';

/* \u2500\u2500\u2500 Helpers \u2500\u2500\u2500 */
const formatFCFA = (n: number) => n.toLocaleString('fr-FR') + ' FCFA';

const typeColors: Record<string, string> = {
  'D\u00e9p\u00f4t': '#1565C0',
  'Retrait': '#EF6C00',
  'Paiement': '#2E7D32',
  'Commission': '#F9A825',
  'Remboursement': '#6A1B9A',
  'Escrow': '#42A5F5',
};

/* \u2500\u2500\u2500 DEPOSIT MODAL \u2500\u2500\u2500 */
function DepositModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: (amount: number) => void }) {
  const [step, setStep] = useState<'amount' | 'method' | 'card' | 'momo' | 'orange' | 'processing' | 'success'>('amount');
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<'card' | 'mtn' | 'orange' | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvc: '' });

  const handlePreset = (p: number) => setAmount(p.toString());
  const amt = parseInt(amount) || 0;

  const handleCardPay = () => {
    setStep('processing');
    setTimeout(() => { setStep('success'); onSuccess(amt); }, 2500);
  };

  const handleOtpConfirm = () => {
    setStep('processing');
    setTimeout(() => { setStep('success'); onSuccess(amt); }, 2500);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-[24px] max-w-[480px] w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-[#EEEEEA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {step !== 'amount' && step !== 'success' && (
              <button onClick={() => setStep('amount')} className="p-1 text-[#75756B] hover:text-[#1A1A14]"><ChevronLeft className="w-5 h-5" /></button>
            )}
            <h3 className="font-display font-bold text-[24px] text-[#1A1A14]">
              {step === 'amount' && 'D\u00e9poser des fonds'}
              {step === 'method' && 'Choisir un moyen'}
              {step === 'card' && 'Carte bancaire'}
              {step === 'momo' && 'MTN Mobile Money'}
              {step === 'orange' && 'Orange Money'}
              {step === 'processing' && 'Traitement...'}
              {step === 'success' && 'Paiement confirm\u00e9 !'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-[#75756B] hover:text-[#1A1A14]"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 'amount' && (
              <motion.div key="amount" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <label className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-2 block">Montant</label>
                <div className="relative mb-4">
                  <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0"
                    className="w-full px-4 py-4 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[16px] text-[28px] font-mono font-semibold text-[#1A1A14] focus:outline-none focus:border-[#2E7D32]" />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[16px] text-[#75756B] font-semibold">FCFA</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {depositPresets.map(p => (
                    <button key={p} onClick={() => handlePreset(p)} className="px-4 py-2 bg-[#F5F5F0] text-[#42423A] rounded-full text-[13px] font-semibold hover:bg-[#E8F5E9] hover:text-[#2E7D32] transition-colors">
                      {p >= 1000000 ? (p / 1000000).toFixed(1) + 'M' : (p / 1000) + 'K'}
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep('method')} disabled={amt < 10000}
                  className="w-full py-4 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors disabled:bg-[#EEEEEA] disabled:text-[#BDBDB5]">Continuer</button>
                <p className="text-[11px] text-[#75756B] mt-2 text-center">Min : 10 000 FCFA \u00b7 Max : 50 000 000 FCFA</p>
              </motion.div>
            )}

            {step === 'method' && (
              <motion.div key="method" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-3">
                <p className="text-[14px] text-[#75756B] mb-4">Montant : <span className="font-mono font-semibold text-[#1A1A14]">{formatFCFA(amt)}</span></p>
                {[
                  { key: 'card' as const, icon: CreditCard, title: 'Carte bancaire', desc: 'Visa, Mastercard', color: '#1565C0', badge: 'Stripe' },
                  { key: 'mtn' as const, icon: Smartphone, title: 'MTN Mobile Money', desc: 'Paiement via MTN MoMo', color: '#FFCC00', badge: 'MTN MoMo' },
                  { key: 'orange' as const, icon: Smartphone, title: 'Orange Money', desc: 'Paiement via Orange Money', color: '#FF6600', badge: 'Orange' },
                ].map(method => (
                  <button key={method.key}
                    onClick={() => { setSelectedMethod(method.key); setStep(method.key === 'card' ? 'card' : method.key === 'mtn' ? 'momo' : 'orange'); }}
                    className="w-full flex items-center gap-4 p-4 rounded-[24px] border-2 border-[#EEEEEA] hover:border-[#2E7D32]/50 transition-all text-left">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: method.color + '20' }}>
                      <method.icon className="w-6 h-6" style={{ color: method.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[14px] font-semibold text-[#1A1A14]">{method.title}</p>
                      <p className="text-[12px] text-[#75756B]">{method.desc}</p>
                    </div>
                    <span className="text-[11px] px-2 py-1 rounded-[6px] font-semibold" style={{ backgroundColor: method.color + '15', color: method.color }}>{method.badge}</span>
                  </button>
                ))}
              </motion.div>
            )}

            {step === 'card' && (
              <motion.div key="card" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <div className="bg-[#E3F2FD] p-3 rounded-[10px] text-[12px] text-[#1565C0] text-center">Mode test \u2014 Utilisez 4242 4242 4242 4242</div>
                <div>
                  <label className="text-[12px] font-semibold text-[#75756B] mb-1 block">Num\u00e9ro de carte</label>
                  <input value={cardData.number} onChange={e => setCardData(prev => ({ ...prev, number: e.target.value }))} placeholder="4242 4242 4242 4242"
                    className="w-full px-4 py-3 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[14px] focus:outline-none focus:border-[#2E7D32] font-mono" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[12px] font-semibold text-[#75756B] mb-1 block">Expiration</label>
                    <input value={cardData.expiry} onChange={e => setCardData(prev => ({ ...prev, expiry: e.target.value }))} placeholder="MM/AA"
                      className="w-full px-4 py-3 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[14px] focus:outline-none focus:border-[#2E7D32] font-mono" />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#75756B] mb-1 block">CVC</label>
                    <input value={cardData.cvc} onChange={e => setCardData(prev => ({ ...prev, cvc: e.target.value }))} placeholder="123"
                      className="w-full px-4 py-3 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[14px] focus:outline-none focus:border-[#2E7D32] font-mono" />
                  </div>
                </div>
                <button onClick={handleCardPay} className="w-full py-4 bg-[#1565C0] text-white font-semibold rounded-[10px] hover:bg-[#0D47A1] transition-colors">Payer {formatFCFA(amt)}</button>
              </motion.div>
            )}

            {step === 'momo' && (
              <motion.div key="momo" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-[#FFCC00] rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-[24px] font-bold text-black">M</span>
                  </div>
                  <p className="font-semibold text-[#1A1A14]">MTN Mobile Money</p>
                </div>
                {otp[0] === '' ? (
                  <>
                    <div>
                      <label className="text-[12px] font-semibold text-[#75756B] mb-1 block">Num\u00e9ro MTN MoMo</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] text-[#75756B]">+237</span>
                        <input value={phoneNumber} onChange={e => setPhoneNumber(e.target.value.replace(/\D/g, ''))} placeholder="6 50 12 34 56" maxLength={9}
                          className="w-full pl-16 pr-4 py-3 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[14px] focus:outline-none focus:border-[#2E7D32] font-mono" />
                      </div>
                    </div>
                    <div className="bg-[#FFF8E1] p-3 rounded-[10px] text-[12px] text-[#75756B] space-y-1">
                      <p>Montant : <span className="font-mono font-semibold text-[#1A1A14]">{formatFCFA(amt)}</span></p>
                      <p>Frais : <span className="font-mono">{formatFCFA(Math.round(amt * 0.005))}</span></p>
                      <p className="border-t border-[#EEEEEA] pt-1 font-semibold">Total : <span className="font-mono text-[#1A1A14]">{formatFCFA(Math.round(amt * 1.005))}</span></p>
                    </div>
                    <button onClick={() => setOtp(['', '', '', ''])} disabled={phoneNumber.length < 9}
                      className="w-full py-4 font-semibold rounded-[10px] transition-colors disabled:bg-[#EEEEEA] disabled:text-[#BDBDB5]"
                      style={{ backgroundColor: phoneNumber.length >= 9 ? '#FFCC00' : undefined, color: phoneNumber.length >= 9 ? '#000' : undefined }}>
                      Envoyer OTP
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-[14px] text-[#75756B] text-center">Entrez le code OTP envoy\u00e9 par MTN</p>
                    <div className="flex justify-center gap-3">
                      {[0, 1, 2, 3].map(i => (
                        <input key={i} value={otp[i]} onChange={e => {
                          const val = e.target.value.replace(/\D/g, '').slice(0, 1);
                          setOtp(prev => prev.map((v, j) => j === i ? val : v));
                          if (val && i < 3) document.getElementById(`otp-${i + 1}`)?.focus();
                        }} id={`otp-${i}`} maxLength={1}
                          className="w-14 h-14 text-center bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[20px] font-mono font-semibold focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/10" />
                      ))}
                    </div>
                    <button onClick={handleOtpConfirm} className="w-full py-4 bg-[#FFCC00] text-black font-semibold rounded-[10px] hover:bg-[#E6B800] transition-colors">V\u00e9rifier</button>
                    <p className="text-[12px] text-[#75756B] text-center">Renvoyer le code (59s)</p>
                  </>
                )}
              </motion.div>
            )}

            {step === 'orange' && (
              <motion.div key="orange" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: '#FF6600' }}>
                    <span className="text-[24px] font-bold text-white">O</span>
                  </div>
                  <p className="font-semibold text-[#1A1A14]">Orange Money</p>
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-[#75756B] mb-1 block">Num\u00e9ro Orange Money</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] text-[#75756B]">+237</span>
                    <input value={phoneNumber} onChange={e => setPhoneNumber(e.target.value.replace(/\D/g, ''))} placeholder="6 55 12 34 56" maxLength={9}
                      className="w-full pl-16 pr-4 py-3 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[14px] focus:outline-none focus:border-[#FF6600] font-mono" />
                  </div>
                </div>
                <div className="bg-[#FFF3E0] p-3 rounded-[10px] text-[12px] text-[#75756B] space-y-1">
                  <p>Montant : <span className="font-mono font-semibold text-[#1A1A14]">{formatFCFA(amt)}</span></p>
                  <p>Frais : <span className="font-mono">{formatFCFA(Math.round(amt * 0.005))}</span></p>
                  <p className="border-t border-[#EEEEEA] pt-1 font-semibold">Total : <span className="font-mono text-[#1A1A14]">{formatFCFA(Math.round(amt * 1.005))}</span></p>
                </div>
                <button onClick={() => { setStep('processing'); setTimeout(() => { setStep('success'); onSuccess(amt); }, 3000); }} disabled={phoneNumber.length < 9}
                  className="w-full py-4 font-semibold rounded-[10px] transition-colors text-white disabled:bg-[#EEEEEA] disabled:text-[#BDBDB5]"
                  style={{ backgroundColor: phoneNumber.length >= 9 ? '#FF6600' : undefined }}>Confirmer le paiement</button>
              </motion.div>
            )}

            {step === 'processing' && (
              <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-12 text-center">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 border-4 border-[#EEEEEA] border-t-[#2E7D32] rounded-full mx-auto mb-6" />
                <p className="text-[16px] font-semibold text-[#1A1A14] mb-1">
                  {selectedMethod === 'card' ? 'Traitement du paiement...' : selectedMethod === 'mtn' ? 'Traitement MTN MoMo...' : 'Traitement Orange Money...'}
                </p>
                <p className="text-[13px] text-[#75756B]">Ne fermez pas cette fen\u00eatre</p>
                <div className="mt-6 mx-auto max-w-[200px] h-2 bg-[#EEEEEA] rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2.5, ease: 'linear' }} className="h-full bg-[#2E7D32] rounded-full" />
                </div>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] }}
                  className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-[#388E3C]" />
                </motion.div>
                <h4 className="font-display font-bold text-[20px] text-[#1A1A14] mb-2">Paiement confirm\u00e9 !</h4>
                <p className="text-[14px] text-[#75756B] mb-1">{formatFCFA(amt)} ont \u00e9t\u00e9 ajout\u00e9s \u00e0 votre portefeuille</p>
                <p className="text-[12px] font-mono text-[#BDBDB5] mb-6">
                  Ref : {selectedMethod === 'card' ? 'CARD' : selectedMethod === 'mtn' ? 'MTN-MOMO' : 'OM'}-20260603-{Math.floor(Math.random() * 99999)}
                </p>
                <button onClick={onClose} className="w-full py-3 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors">
                  Retour au portefeuille
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* \u2500\u2500\u2500 WITHDRAW MODAL \u2500\u2500\u2500 */
function WithdrawModal({ maxAmount, onClose, onSuccess }: { maxAmount: number; onClose: () => void; onSuccess: (amount: number) => void }) {
  const [step, setStep] = useState<'amount' | 'confirm' | 'processing' | 'success'>('amount');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'bank' | 'momo'>('bank');
  const [phoneNumber, setPhoneNumber] = useState('');

  const amt = parseInt(amount) || 0;
  const fee = Math.round(amt * 0.01);
  const net = amt - fee;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[24px] max-w-[440px] w-full" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-[#EEEEEA] flex items-center justify-between">
          <h3 className="font-display font-bold text-[24px] text-[#1A1A14]">Retirer des fonds</h3>
          <button onClick={onClose} className="p-1 text-[#75756B] hover:text-[#1A1A14]"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 'amount' && (
              <motion.div key="w-amount" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                <div className="bg-[#E8F5E9] p-4 rounded-[10px]">
                  <p className="text-[12px] text-[#75756B]">Solde disponible</p>
                  <p className="text-[24px] font-mono font-semibold text-[#2E7D32]">{formatFCFA(maxAmount)}</p>
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-[#75756B] mb-1 block">Montant \u00e0 retirer</label>
                  <div className="relative">
                    <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0"
                      className="w-full px-4 py-3 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[20px] font-mono font-semibold focus:outline-none focus:border-[#2E7D32]" />
                    <button onClick={() => setAmount(maxAmount.toString())} className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#2E7D32] font-semibold hover:underline">Max</button>
                  </div>
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-[#75756B] mb-2 block">M\u00e9thode de retrait</label>
                  <div className="flex gap-3">
                    <button onClick={() => setMethod('bank')} className={`flex-1 p-3 border-2 rounded-[10px] text-center transition-colors ${method === 'bank' ? 'border-[#2E7D32] bg-[#E8F5E9]' : 'border-[#EEEEEA]'}`}>
                      <CreditCard className="w-6 h-6 mx-auto mb-1 text-[#1565C0]" /><p className="text-[12px] font-semibold">Virement bancaire</p>
                    </button>
                    <button onClick={() => setMethod('momo')} className={`flex-1 p-3 border-2 rounded-[10px] text-center transition-colors ${method === 'momo' ? 'border-[#2E7D32] bg-[#E8F5E9]' : 'border-[#EEEEEA]'}`}>
                      <Smartphone className="w-6 h-6 mx-auto mb-1 text-[#FFCC00]" /><p className="text-[12px] font-semibold">Mobile Money</p>
                    </button>
                  </div>
                </div>
                {method === 'momo' && (
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] text-[#75756B]">+237</span>
                    <input value={phoneNumber} onChange={e => setPhoneNumber(e.target.value.replace(/\D/g, ''))} placeholder="Num\u00e9ro de t\u00e9l\u00e9phone" maxLength={9}
                      className="w-full pl-16 pr-4 py-3 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[14px] focus:outline-none focus:border-[#2E7D32] font-mono" />
                  </div>
                )}
                <button onClick={() => setStep('confirm')} disabled={amt < 50000 || amt > maxAmount}
                  className="w-full py-4 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors disabled:bg-[#EEEEEA] disabled:text-[#BDBDB5]">Continuer</button>
                <p className="text-[11px] text-[#75756B] text-center">Min : 50 000 FCFA</p>
              </motion.div>
            )}
            {step === 'confirm' && (
              <motion.div key="w-confirm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                <h4 className="font-semibold text-[#1A1A14]">R\u00e9capitulatif</h4>
                <div className="bg-[#F5F5F0] p-4 rounded-[10px] space-y-2 text-[14px]">
                  <div className="flex justify-between"><span className="text-[#75756B]">Montant</span><span className="font-mono font-semibold">{formatFCFA(amt)}</span></div>
                  <div className="flex justify-between"><span className="text-[#75756B]">Frais (1%)</span><span className="font-mono text-[#D32F2F]">-{formatFCFA(fee)}</span></div>
                  <div className="border-t border-[#EEEEEA] pt-2 flex justify-between font-semibold"><span className="text-[#1A1A14]">Net \u00e0 recevoir</span><span className="font-mono text-[#2E7D32]">{formatFCFA(net)}</span></div>
                </div>
                <p className="text-[12px] text-[#75756B]">Destination : {method === 'bank' ? 'Compte bancaire ECOBANK' : `+237 ${phoneNumber}`}</p>
                <button onClick={() => { setStep('processing'); setTimeout(() => { setStep('success'); onSuccess(amt); }, 3000); }}
                  className="w-full py-4 bg-[#D32F2F] text-white font-semibold rounded-[10px] hover:bg-[#B71C1C] transition-colors">Confirmer le retrait</button>
                <button onClick={() => setStep('amount')} className="w-full py-3 border border-[#EEEEEA] text-[#42423A] font-semibold rounded-[10px] hover:bg-[#F5F5F0] transition-colors">Modifier</button>
              </motion.div>
            )}
            {step === 'processing' && (
              <motion.div key="w-processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 border-4 border-[#EEEEEA] border-t-[#D32F2F] rounded-full mx-auto mb-4" />
                <p className="text-[16px] font-semibold text-[#1A1A14]">Traitement du retrait...</p>
              </motion.div>
            )}
            {step === 'success' && (
              <motion.div key="w-success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] }}
                  className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-[#388E3C]" />
                </motion.div>
                <h4 className="font-display font-bold text-[20px] text-[#1A1A14] mb-2">Retrait initi\u00e9 !</h4>
                <p className="text-[14px] text-[#75756B] mb-1">{formatFCFA(net)} seront disponibles sous 24-48h</p>
                <button onClick={onClose} className="w-full mt-6 py-3 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-colors">Retour au portefeuille</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* \u2500\u2500\u2500 MAIN WALLET PAGE \u2500\u2500\u2500 */
export default function Wallet() {
  const [role, setRole] = useState<'producer' | 'distributor'>('producer');
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [transactionList, setTransactionList] = useState<Transaction[]>(initialTransactions);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(initialPaymentMethods);
  const [balance, setBalance] = useState(role === 'producer' ? producerStats.balance : distributorStats.balance);
  const [filterType, setFilterType] = useState<string>('Tous');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredTransactions = transactionList.filter(t => filterType === 'Tous' || t.type === filterType);
  const paginated = filteredTransactions.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

  const handleDepositSuccess = useCallback((amount: number) => {
    setBalance(prev => prev + amount);
    const newTx: Transaction = {
      id: `TX-${String(transactionList.length + 1).padStart(3, '0')}`,
      date: new Date().toLocaleDateString('fr-FR'),
      type: 'D\u00e9p\u00f4t',
      description: `D\u00e9p\u00f4t ${role === 'producer' ? 'producteur' : 'distributeur'}`,
      amount, balanceAfter: balance + amount, status: 'R\u00e9ussi',
    };
    setTransactionList(prev => [newTx, ...prev]);
  }, [balance, role, transactionList.length]);

  const handleWithdrawSuccess = useCallback((amount: number) => {
    setBalance(prev => prev - amount);
    const newTx: Transaction = {
      id: `TX-${String(transactionList.length + 1).padStart(3, '0')}`,
      date: new Date().toLocaleDateString('fr-FR'),
      type: 'Retrait', description: 'Retrait vers compte',
      amount: -amount, balanceAfter: balance - amount, status: 'En attente',
    };
    setTransactionList(prev => [newTx, ...prev]);
  }, [balance, transactionList.length]);

  const removePaymentMethod = (id: string) => setPaymentMethods(prev => prev.filter(pm => pm.id !== id));
  const setDefaultMethod = (id: string) => setPaymentMethods(prev => prev.map(pm => ({ ...pm, isDefault: pm.id === id })));

  const exportCSV = () => {
    const headers = 'Date,Type,Description,Montant,Statut\n';
    const rows = filteredTransactions.map(t => `${t.date},${t.type},"${t.description}",${t.amount},${t.status}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'transactions-agrilink.csv'; a.click();
  };

  const stats = role === 'producer' ? producerStats : distributorStats;

  // Type-safe stat access
  const getStatValue = (key: string): number => {
    return (stats as unknown as Record<string, number>)[key] ?? 0;
  };

  return (
    <div className="min-h-[100dvh] pt-[72px] bg-[#FAFAF5]">
      <div className="bg-white border-b border-[#EEEEEA] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display font-bold text-[32px] text-[#1A1A14]">Portefeuille</h1>
            <p className="text-[14px] text-[#75756B] mt-1">{role === 'producer' ? 'G\u00e9rez vos revenus et retraits' : 'G\u00e9rez vos paiements et d\u00e9p\u00f4ts'}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setRole('producer')} className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all ${role === 'producer' ? 'bg-[#2E7D32] text-white' : 'bg-[#F5F5F0] text-[#75756B]'}`}>Producteur</button>
            <button onClick={() => setRole('distributor')} className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all ${role === 'distributor' ? 'bg-[#2E7D32] text-white' : 'bg-[#F5F5F0] text-[#75756B]'}`}>Distributeur</button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {role === 'producer' ? (
            <>
              {[
                { label: 'Solde disponible', valueKey: 'balance', color: '#2E7D32', icon: WalletIcon },
                { label: 'En cours de validation', valueKey: 'pendingValidation', color: '#F9A825', icon: Clock },
                { label: 'Retir\u00e9 ce mois', valueKey: 'withdrawnThisMonth', color: '#EF6C00', icon: TrendingDown },
                { label: 'Gains total', valueKey: 'totalEarnings', color: '#1565C0', icon: TrendingUp },
              ].map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-white rounded-[16px] border border-[#EEEEEA] p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{ backgroundColor: s.color + '15' }}>
                      <s.icon className="w-4 h-4" style={{ color: s.color }} />
                    </div>
                  </div>
                  <p className="text-[12px] text-[#75756B] font-semibold uppercase tracking-wider">{s.label}</p>
                  <p className="text-[20px] font-mono font-semibold text-[#1A1A14] mt-1">{formatFCFA(getStatValue(s.valueKey))}</p>
                </motion.div>
              ))}
            </>
          ) : (
            <>
              {[
                { label: 'Solde d\u00e9pos\u00e9', valueKey: 'balance', color: '#2E7D32', icon: WalletIcon },
                { label: 'En escrow', valueKey: 'inEscrow', color: '#42A5F5', icon: ShieldCheck },
                { label: 'D\u00e9pens\u00e9 ce mois', valueKey: 'spentThisMonth', color: '#EF6C00', icon: TrendingDown },
                { label: 'D\u00e9penses total', valueKey: 'totalSpent', color: '#1565C0', icon: TrendingUp },
              ].map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-white rounded-[16px] border border-[#EEEEEA] p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{ backgroundColor: s.color + '15' }}>
                      <s.icon className="w-4 h-4" style={{ color: s.color }} />
                    </div>
                  </div>
                  <p className="text-[12px] text-[#75756B] font-semibold uppercase tracking-wider">{s.label}</p>
                  <p className="text-[20px] font-mono font-semibold text-[#1A1A14] mt-1">{formatFCFA(getStatValue(s.valueKey))}</p>
                </motion.div>
              ))}
            </>
          )}
        </div>

        {/* Two Column */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left */}
          <div className="lg:col-span-3 space-y-6">
            {/* Transactions */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-[16px] border border-[#EEEEEA] overflow-hidden">
              <div className="p-4 border-b border-[#EEEEEA] flex items-center justify-between flex-wrap gap-3">
                <h3 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider">Historique des transactions</h3>
                <div className="flex items-center gap-2">
                  <select value={filterType} onChange={e => setFilterType(e.target.value)}
                    className="px-3 py-1.5 bg-[#FAFAF5] border border-[#EEEEEA] rounded-[10px] text-[12px] focus:outline-none focus:border-[#2E7D32]">
                    <option value="Tous">Tous les types</option><option value="D\u00e9p\u00f4t">D\u00e9p\u00f4t</option><option value="Retrait">Retrait</option><option value="Paiement">Paiement</option><option value="Commission">Commission</option>
                  </select>
                  <button onClick={exportCSV} className="px-3 py-1.5 text-[12px] border border-[#EEEEEA] text-[#42423A] rounded-[10px] hover:bg-[#F5F5F0] flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" /> CSV
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F5F5F0]">
                      <th className="text-left text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-4 py-3">Date</th>
                      <th className="text-left text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-4 py-3">Type</th>
                      <th className="text-left text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-4 py-3">Description</th>
                      <th className="text-right text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-4 py-3">Montant</th>
                      <th className="text-center text-[11px] font-semibold text-[#75756B] uppercase tracking-wider px-4 py-3">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((tx, i) => (
                      <motion.tr key={tx.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                        className="border-b border-[#EEEEEA] hover:bg-[#E8F5E9]/30 transition-colors">
                        <td className="px-4 py-3 text-[12px] font-mono text-[#75756B]">{tx.date}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 rounded-[6px] text-[11px] font-semibold" style={{ backgroundColor: (typeColors[tx.type] || '#75756B') + '15', color: typeColors[tx.type] || '#75756B' }}>{tx.type}</span>
                        </td>
                        <td className="px-4 py-3 text-[13px] text-[#42423A]">{tx.description}</td>
                        <td className={`px-4 py-3 text-[13px] font-mono text-right font-semibold ${tx.amount >= 0 ? 'text-[#2E7D32]' : 'text-[#D32F2F]'}`}>{tx.amount >= 0 ? '+' : ''}{formatFCFA(tx.amount)}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-[11px] px-2 py-0.5 rounded-[6px] font-semibold ${tx.status === 'R\u00e9ussi' ? 'bg-[#E8F5E9] text-[#388E3C]' : tx.status === 'En attente' ? 'bg-[#FFF8E1] text-[#F9A825]' : 'bg-[#FFEBEE] text-[#D32F2F]'}`}>{tx.status}</span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {totalPages > 1 && (
                <div className="p-4 border-t border-[#EEEEEA] flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button key={i} onClick={() => setCurrentPage(i + 1)}
                      className={`w-8 h-8 rounded-full text-[12px] font-semibold transition-colors ${currentPage === i + 1 ? 'bg-[#2E7D32] text-white' : 'bg-[#F5F5F0] text-[#75756B] hover:bg-[#E8F5E9]'}`}>{i + 1}</button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Charts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white rounded-[16px] border border-[#EEEEEA] p-4">
                <h3 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-4">Flux mensuel (6 mois)</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={monthlyData}><CartesianGrid strokeDasharray="3 3" stroke="#EEEEEA" /><XAxis dataKey="month" tick={{ fontSize: 12, fill: '#75756B' }} /><YAxis tick={{ fontSize: 11, fill: '#75756B' }} tickFormatter={(v: number) => `${v / 1000000}M`} /><Tooltip formatter={(value: number) => [formatFCFA(value), '']} contentStyle={{ borderRadius: '10px', border: '1px solid #EEEEEA', fontSize: '12px' }} /><Bar dataKey="income" name="Entr\u00e9es" fill="#2E7D32" radius={[4, 4, 0, 0]} /><Bar dataKey="expenses" name="Sorties" fill="#D32F2F" radius={[4, 4, 0, 0]} /></BarChart>
                </ResponsiveContainer>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white rounded-[16px] border border-[#EEEEEA] p-4">
                <h3 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-4">R\u00e9partition par type</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart><Pie data={transactionTypeBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">{transactionTypeBreakdown.map((entry, index) => (<Cell key={index} fill={entry.color} />))}</Pie><Tooltip formatter={(value: number) => formatFCFA(value)} contentStyle={{ fontSize: '12px', borderRadius: '10px' }} /><Legend wrapperStyle={{ fontSize: '11px' }} /></PieChart>
                </ResponsiveContainer>
              </motion.div>
            </div>

            {/* Payment Methods */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-white rounded-[16px] border border-[#EEEEEA] p-6">
              <h3 className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-4">Moyens de paiement</h3>
              <div className="space-y-3">
                {paymentMethods.map(pm => (
                  <div key={pm.id} className="flex items-center gap-4 p-3 bg-[#FAFAF5] rounded-[10px]">
                    <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${pm.type === 'card' ? 'bg-[#E3F2FD]' : pm.type === 'mtn_momo' ? 'bg-[#FFF8E1]' : 'bg-[#FFF3E0]'}`}>
                      {pm.type === 'card' ? <CreditCard className="w-5 h-5 text-[#1565C0]" /> : pm.type === 'mtn_momo' ? <Smartphone className="w-5 h-5 text-[#F9A825]" /> : <Smartphone className="w-5 h-5 text-[#FF6600]" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-[14px] font-semibold text-[#42423A]">{pm.name}</p>
                      <p className="text-[12px] font-mono text-[#75756B]">{pm.number}</p>
                      {pm.expiry && <p className="text-[11px] text-[#BDBDB5]">Exp : {pm.expiry}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      {pm.isDefault && <span className="text-[11px] px-2 py-0.5 bg-[#E8F5E9] text-[#2E7D32] rounded-[6px] font-semibold">Par d\u00e9faut</span>}
                      {!pm.isDefault && <button onClick={() => setDefaultMethod(pm.id)} className="text-[11px] text-[#75756B] hover:text-[#2E7D32]">D\u00e9finir par d\u00e9faut</button>}
                      <button onClick={() => removePaymentMethod(pm.id)} className="p-1.5 text-[#BDBDB5] hover:text-[#D32F2F] hover:bg-[#FFEBEE] rounded-full transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 px-4 py-2.5 border border-[#EEEEEA] text-[#42423A] text-[13px] font-semibold rounded-[10px] hover:bg-[#F5F5F0] flex items-center gap-2">
                <Plus className="w-4 h-4" /> Ajouter un moyen de paiement
              </button>
            </motion.div>
          </div>

          {/* Right: Wallet Card */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8 sticky top-[80px]">
              <div className="text-center mb-8">
                <p className="text-[12px] font-semibold text-[#75756B] uppercase tracking-wider mb-2">Solde disponible</p>
                <motion.div key={balance} initial={{ scale: 1.05 }} animate={{ scale: 1 }} transition={{ duration: 0.3 }}>
                  <span className="font-display font-bold text-[40px] text-[#1A1A14]">{balance.toLocaleString('fr-FR')}</span>
                  <span className="text-[20px] text-[#75756B] ml-2">FCFA</span>
                </motion.div>
                <div className="mt-3 w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] flex items-center justify-center">
                  <WalletIcon className="w-12 h-12 text-[#2E7D32]" />
                </div>
              </div>
              <div className="space-y-3">
                {role === 'producer' ? (
                  <button onClick={() => setShowWithdraw(true)} className="w-full py-4 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-all hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" /> Retirer des fonds
                  </button>
                ) : (
                  <button onClick={() => setShowDeposit(true)} className="w-full py-4 bg-[#2E7D32] text-white font-semibold rounded-[10px] hover:bg-[#1B5E20] transition-all hover:shadow-[0_4px_16px_rgba(27,94,32,0.25)] flex items-center justify-center gap-2">
                    <Upload className="w-5 h-5" /> D\u00e9poser des fonds
                  </button>
                )}
                <button className="w-full py-3 border border-[#EEEEEA] text-[#42423A] font-semibold rounded-[10px] hover:bg-[#F5F5F0] transition-colors">Historique complet</button>
              </div>

              {role === 'producer' ? (
                <div className="mt-6 p-4 bg-[#FFF8E1] rounded-[10px]">
                  <div className="flex items-center gap-2 mb-1"><Clock className="w-4 h-4 text-[#F9A825]" /><span className="text-[13px] font-semibold text-[#F9A825]">En cours de validation</span></div>
                  <p className="text-[13px] font-mono font-semibold text-[#1A1A14]">{formatFCFA(getStatValue('pendingValidation'))}</p>
                  <p className="text-[11px] text-[#75756B] mt-1">Disponible sous 48h apr\u00e8s confirmation</p>
                </div>
              ) : (
                <div className="mt-6 p-4 bg-[#E3F2FD] rounded-[10px]">
                  <div className="flex items-center gap-2 mb-1"><ShieldCheck className="w-4 h-4 text-[#1565C0]" /><span className="text-[13px] font-semibold text-[#1565C0]">En attente de livraison</span></div>
                  <p className="text-[13px] font-mono font-semibold text-[#1A1A14]">{formatFCFA(getStatValue('inEscrow'))}</p>
                  <p className="text-[11px] text-[#75756B] mt-1">Ces fonds seront lib\u00e9r\u00e9s \u00e0 la confirmation de livraison</p>
                </div>
              )}
            </motion.div>

            {role === 'distributor' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-[#E3F2FD] rounded-[16px] p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#1565C0] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[14px] font-semibold text-[#0D47A1] mb-1">Paiement s\u00e9curis\u00e9 avec escrow</h4>
                    <p className="text-[13px] text-[#75756B] leading-relaxed">Vos fonds sont prot\u00e9g\u00e9s jusqu'\u00e0 la livraison confirm\u00e9e. Le producteur ne re\u00e7oit le paiement que lorsque vous confirmez la r\u00e9ception.</p>
                    <button className="mt-2 text-[12px] text-[#1565C0] font-semibold hover:underline">En savoir plus</button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showDeposit && <DepositModal onClose={() => setShowDeposit(false)} onSuccess={handleDepositSuccess} />}
        {showWithdraw && <WithdrawModal maxAmount={balance} onClose={() => setShowWithdraw(false)} onSuccess={handleWithdrawSuccess} />}
      </AnimatePresence>
    </div>
  );
}
