import React from 'react';
import { StarIcon } from './Icons';

interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "سارة العلي",
    text: "كنت أعاني من الأرق لفترة طويلة، بعد استخدام هذا المنتج لمدة أسبوعين، تحسن نومي بشكل ملحوظ.",
    rating: 5,
    location: "الرياض"
  },
  {
    id: 2,
    name: "محمد سالم",
    text: "منتج ممتاز ويساعد فعلاً على الاسترخاء وتقليل التوتر. خدمة التوصيل كانت سريعة جداً.",
    rating: 5,
    location: "جدة"
  },
  {
    id: 3,
    name: "نورة الأسمري",
    text: "جربت أنواع كثيرة من الأشواغاندا، لكن هذا النوع هو الأفضل من حيث الجودة والفعالية.",
    rating: 4,
    location: "الدمام"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">تجارب عملائنا</h2>
          <p className="text-gray-500">ماذا يقولون عن نوتري ماكس أشواغاندا</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div key={item.id} className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon 
                    key={i} 
                    className={`w-5 h-5 ${i < item.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg min-h-[80px]">"{item.text}"</p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <div className="w-12 h-12 rounded-full bg-brand-green text-white flex items-center justify-center font-bold text-xl">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <span className="text-xs text-gray-500">{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};