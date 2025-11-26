import React, { useState } from 'react';
import { OrderFormData } from '../types';
import { CheckCircleIcon } from './Icons';

export const OrderForm: React.FC = () => {
  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    city: '',
    phone: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center border-2 border-brand-green">
        <div className="flex justify-center mb-4 text-brand-green">
          <CheckCircleIcon className="w-16 h-16" />
        </div>
        <h3 className="text-2xl font-bold text-brand-green mb-2">شكراً لطلبك!</h3>
        <p className="text-gray-600 mb-6">سيتصل بك فريقنا قريباً لتأكيد الطلب وترتيب التوصيل.</p>
        <button 
          onClick={() => { setSubmitted(false); setFormData({fullName: '', city: '', phone: ''}); }}
          className="text-brand-green font-semibold underline hover:text-brand-accent"
        >
          طلب جديد
        </button>
      </div>
    );
  }

  return (
    <div id="order-section" className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-brand-accent relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-green to-brand-accent"></div>
      
      <h3 className="text-2xl font-bold text-center mb-2 text-brand-text">اطلب الآن والدفع عند الاستلام</h3>
      <p className="text-center text-gray-500 mb-8 text-sm">عرض خاص لفترة محدودة - التوصيل متاح لجميع المدن</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="fullName" className="block text-sm font-bold text-gray-700 mb-2">الاسم الكامل</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="أدخل اسمك هنا"
            className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label htmlFor="city" className="block text-sm font-bold text-gray-700 mb-2">المدينة</label>
          <input
            type="text"
            id="city"
            name="city"
            required
            value={formData.city}
            onChange={handleChange}
            placeholder="مدينتك الحالية"
            className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="05xxxxxxxx"
            className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all dir-ltr text-right"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-brand-accent hover:bg-yellow-600 text-white font-bold py-4 rounded-lg shadow-md transform transition hover:-translate-y-0.5 text-lg"
        >
          تأكيد الطلب الآن
        </button>
        
        <p className="text-xs text-center text-gray-400 mt-4">
          * نضمن سرية بياناتك بالكامل
        </p>
      </form>
    </div>
  );
};