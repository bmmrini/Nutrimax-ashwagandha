import React, { useState } from 'react';
import { BotIcon } from './Icons';
import { askProductQuestion } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ProductQA: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'مرحباً بك! أنا مساعد نوتري ماكس الذكي. هل لديك أي استفسار حول المنتج؟' }
  ]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setLoading(true);

    const answer = await askProductQuestion(userMsg.text);
    
    setMessages(prev => [...prev, { role: 'model', text: answer }]);
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-brand-light mt-8">
      <div className="flex items-center gap-3 mb-4 border-b border-gray-100 pb-3">
        <div className="p-2 bg-brand-green/10 rounded-full text-brand-green">
          <BotIcon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-lg text-brand-green">اسأل الخبير الذكي</h3>
          <p className="text-xs text-gray-500">مدعوم بواسطة Google Gemini</p>
        </div>
      </div>

      <div className="h-64 overflow-y-auto mb-4 space-y-3 p-2 bg-gray-50 rounded-lg">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-[80%] p-3 rounded-xl text-sm ${
              msg.role === 'user' 
                ? 'bg-white border border-gray-200 text-gray-800 rounded-tr-none' 
                : 'bg-brand-green text-white rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-end">
            <div className="bg-brand-green/10 text-brand-green px-4 py-2 rounded-xl rounded-tl-none text-xs animate-pulse">
              جاري الكتابة...
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleAsk} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="مثال: هل هو آمن للحوامل؟"
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-green/50 text-sm"
        />
        <button 
          type="submit"
          disabled={loading}
          className="bg-brand-green hover:bg-brand-green/90 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors disabled:opacity-50"
        >
          إرسال
        </button>
      </form>
    </div>
  );
};