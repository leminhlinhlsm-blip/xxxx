
import React, { useState, useEffect, useMemo } from 'react';
import { 
  CreditCard, 
  Banknote, 
  History as HistoryIcon, 
  Download, 
  Share2, 
  CheckCircle2, 
  Copy,
  ChevronRight,
  Info,
  ExternalLink,
  Smartphone
} from 'lucide-react';
import { DEFAULT_ACCOUNTS, MB_BANK, QR_TEMPLATES } from './constants';
import { getVietQRUrl, formatCurrency } from './services/qrService';
import { Account } from './types';

const App: React.FC = () => {
  const [selectedAccount, setSelectedAccount] = useState<Account>(DEFAULT_ACCOUNTS[0]);
  const [amount, setAmount] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [template, setTemplate] = useState<string>('compact2');
  const [qrUrl, setQrUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(true);
  const [copiedType, setCopiedType] = useState<'stk' | 'all' | null>(null);

  useEffect(() => {
    setIsGenerating(true);
    const amountNum = amount ? parseInt(amount.replace(/\D/g, ''), 10) : undefined;
    const url = getVietQRUrl({
      bankId: selectedAccount.bankId,
      accountNo: selectedAccount.accountNo,
      amount: amountNum,
      description: description,
      template: template
    });
    setQrUrl(url);
  }, [selectedAccount, amount, description, template]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setAmount(value);
  };

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(selectedAccount.accountNo);
    setCopiedType('stk');
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleCopyAll = () => {
    const info = `STK: ${selectedAccount.accountNo}\nNgân hàng: ${MB_BANK.name}\nSố tiền: ${amountDisplay}\nNội dung: ${description || 'Thanh toan'}`;
    navigator.clipboard.writeText(info);
    setCopiedType('all');
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(qrUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `VietQR-${selectedAccount.accountNo}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('Download failed', err);
      // Fallback: Mở ảnh trong tab mới nếu download bị chặn
      window.open(qrUrl, '_blank');
    }
  };

  const amountDisplay = useMemo(() => {
    if (!amount) return '0 ₫';
    return formatCurrency(parseInt(amount, 10));
  }, [amount]);

  return (
    <div className="min-h-screen bg-[#F0F2F5] text-slate-900 pb-24 lg:pb-12">
      {/* Dynamic Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-700 to-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
                VietQR Generator
              </h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Premium MB Bank Tool</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
              <HistoryIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Settings (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Account Card Selection */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-600 flex items-center gap-2 px-1">
                <CreditCard className="w-4 h-4 text-blue-600" />
                Tài khoản thụ hưởng
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DEFAULT_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.id}
                    onClick={() => setSelectedAccount(acc)}
                    className={`relative p-5 rounded-2xl border-2 text-left transition-all duration-300 ${
                      selectedAccount.id === acc.id 
                        ? 'border-blue-600 bg-white ring-8 ring-blue-600/5 shadow-xl shadow-blue-100' 
                        : 'border-white bg-white/60 hover:border-slate-300 shadow-sm'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className={`text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded-md ${
                         selectedAccount.id === acc.id ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
                      }`}>
                        {acc.label}
                      </span>
                      <img src={MB_BANK.logo} alt="MB" className="h-4" />
                    </div>
                    <div className="text-xl font-mono font-bold text-slate-800 mb-1">
                      {acc.accountNo}
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium">
                      Ngân hàng TMCP Quân Đội (MB)
                    </div>
                    {selectedAccount.id === acc.id && (
                      <div className="absolute -top-2 -right-2 bg-blue-600 text-white rounded-full p-1 shadow-lg">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Details */}
            <div className="bg-white rounded-[2rem] p-6 lg:p-8 shadow-sm border border-slate-100 space-y-6">
              {/* Amount Input */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-600 flex items-center gap-2 px-1">
                  <Banknote className="w-4 h-4 text-emerald-500" />
                  Số tiền cần chuyển
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    value={amount}
                    onChange={handleAmountChange}
                    placeholder="0"
                    className="w-full pl-6 pr-16 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all text-3xl font-bold text-slate-800 placeholder:text-slate-200"
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-300 group-focus-within:text-blue-500">
                    ₫
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[50000, 100000, 200000, 500000, 1000000].map(val => (
                    <button
                      key={val}
                      onClick={() => setAmount(val.toString())}
                      className="px-4 py-2 bg-white border border-slate-200 hover:border-blue-400 hover:text-blue-600 text-slate-600 text-sm font-bold rounded-xl transition-all shadow-sm"
                    >
                      +{val/1000}k
                    </button>
                  ))}
                  <button
                    onClick={() => setAmount('')}
                    className="px-4 py-2 bg-rose-50 text-rose-600 text-sm font-bold rounded-xl hover:bg-rose-100 transition-colors"
                  >
                    Xoá
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-600 px-1">
                  Nội dung chuyển khoản (Tùy chọn)
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value.normalize('NFD').replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D"))}
                  placeholder="Ví dụ: Thanh toan tien hang"
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:bg-white outline-none transition-all font-medium"
                />
              </div>

              {/* Template Select */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-600 px-1">
                  Giao diện mã QR
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {QR_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      onClick={() => setTemplate(tpl.id)}
                      className={`py-3 rounded-xl text-xs font-bold border-2 transition-all ${
                        template === tpl.id
                          ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                          : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                      }`}
                    >
                      {tpl.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: QR Preview (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-blue-900/10 border border-white flex flex-col items-center">
              <div className="mb-6 text-center space-y-1">
                <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">Quét để thanh toán</h2>
                <div className="flex items-center justify-center gap-2 text-emerald-500">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  <span className="text-[11px] font-bold uppercase tracking-wider">Hỗ trợ tất cả ngân hàng</span>
                </div>
              </div>

              {/* QR Display */}
              <div className="relative group w-full aspect-square max-w-[320px] mx-auto bg-slate-50 rounded-3xl p-4 flex items-center justify-center overflow-hidden">
                <div className={`absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center transition-opacity duration-300 ${isGenerating ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                
                <img 
                  src={qrUrl} 
                  alt="VietQR" 
                  className={`w-full h-full object-contain mix-blend-multiply transition-all duration-500 ${isGenerating ? 'scale-95 blur-sm' : 'scale-100 blur-0'}`}
                  onLoad={() => setIsGenerating(false)}
                />
              </div>

              {/* Quick Info Box */}
              <div className="w-full mt-8 bg-blue-50/50 rounded-3xl p-5 border border-blue-100/50 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold text-blue-400 uppercase">Tài khoản nguồn</p>
                    <p className="text-sm font-black text-blue-900">{selectedAccount.accountNo}</p>
                  </div>
                  <button 
                    onClick={handleCopyAccount}
                    className="p-2.5 bg-white rounded-xl shadow-sm text-blue-600 hover:bg-blue-600 hover:text-white transition-all active:scale-90"
                  >
                    {copiedType === 'stk' ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>

                <div className="h-px bg-blue-200/30 w-full"></div>

                <div className="flex justify-between items-end">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold text-blue-400 uppercase">Số tiền</p>
                    <p className="text-xl font-black text-blue-900">{amountDisplay}</p>
                  </div>
                  <button 
                    onClick={handleCopyAll}
                    className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 text-xs font-bold rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95"
                  >
                    {copiedType === 'all' ? <CheckCircle2 className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                    {copiedType === 'all' ? 'Đã chép' : 'Sao chép hết'}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 w-full mt-6">
                <button 
                  onClick={handleDownload}
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-black transition-all active:scale-95 shadow-lg shadow-slate-200"
                >
                  <Download className="w-5 h-5" />
                  Lưu ảnh
                </button>
                <button 
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: 'QR Thanh toán MB Bank',
                        text: `Chuyển tiền đến STK ${selectedAccount.accountNo}`,
                        url: qrUrl
                      });
                    }
                  }}
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-100"
                >
                  <Share2 className="w-5 h-5" />
                  Chia sẻ
                </button>
              </div>
            </div>

            {/* Hint */}
            <div className="mt-6 flex items-start gap-3 p-4 bg-white/60 rounded-2xl border border-slate-200 border-dashed">
              <Info className="w-5 h-5 text-blue-500 shrink-0" />
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                Sử dụng App Ngân hàng của bạn quét mã này để tự động điền Số tài khoản, Số tiền và Nội dung chuyển khoản một cách chính xác nhất.
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-6 left-4 right-4 z-50">
         <button 
           onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
           className="w-full flex items-center justify-between px-6 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-2xl ring-4 ring-white"
         >
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Smartphone className="w-5 h-5" />
             </div>
             <span>Xem mã QR vừa tạo</span>
           </div>
           <ChevronRight className="w-5 h-5 animate-pulse" />
         </button>
      </div>
    </div>
  );
};

export default App;
