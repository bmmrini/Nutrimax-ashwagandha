import React from 'react';
import { OrderForm } from './components/OrderForm';
import { ProductQA } from './components/ProductQA';
import { Testimonials } from './components/Testimonials';
import { LeafIcon, MoonIcon, ShieldCheckIcon } from './components/Icons';

// Replaced broken image link with a reliable supplement bottle placeholder
const PRODUCT_IMAGE_URL = "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop"; 

function App() {
  const scrollToOrder = () => {
    document.getElementById('order-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-black text-brand-green tracking-tighter">
            NutriMax<span className="text-brand-accent">.</span>
          </div>
          <button 
            onClick={scrollToOrder}
            className="bg-brand-green text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-green-800 transition-colors"
          >
            اطلب الآن
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-12 pb-20 lg:pt-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Text Content */}
            <div className="lg:w-1/2 text-center lg:text-right z-10">
              <div className="inline-block bg-green-100 text-brand-green px-4 py-1 rounded-full text-sm font-bold mb-6">
                🌿 المنتج الطبيعي رقم 1 للتوازن والهدوء
              </div>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                استعد توازنك مع <br/>
                <span className="text-brand-green">أشواغاندا نوتري ماكس</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                تركيبة أيورفيدية متطورة تساعدك على مقاومة التوتر، تحسين جودة النوم، وتعزيز صفاء الذهن والطاقة الجسدية.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={scrollToOrder}
                  className="bg-brand-accent hover:bg-yellow-600 text-white text-xl font-bold px-8 py-4 rounded-xl shadow-lg shadow-yellow-500/20 transition-all transform hover:scale-105"
                >
                  احصل عليه الآن
                </button>
                <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                  <ShieldCheckIcon className="w-5 h-5 text-brand-green" />
                  <span>ضمان الجودة 100%</span>
                </div>
              </div>
              
              {/* Gemini QA Widget */}
              <div className="mt-10 lg:max-w-md">
                <ProductQA />
              </div>
            </div>

            {/* Image Section */}
            <div className="lg:w-1/2 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-brand-green/10 to-brand-accent/10 rounded-full blur-3xl -z-10"></div>
              {/* Emulating the product shot from the prompt */}
              <div className="relative mx-auto max-w-sm bg-white p-4 rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                 <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-[4/5] relative group">
                    <img 
                      src={PRODUCT_IMAGE_URL} 
                      alt="NutriMax Ashwagandha Bottle" 
                      className="w-full h-full object-cover mix-blend-multiply"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white font-bold">NutriMax Ashwagandha</span>
                    </div>
                 </div>
                 <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-full text-brand-green">
                        <LeafIcon />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">تركيز عالي</p>
                        <p className="font-bold text-brand-text">60 كبسولة</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">لماذا تختار نوتري ماكس؟</h2>
            <p className="text-gray-500">فوائد مثبتة لتحسين جودة حياتك اليومية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-green-50 transition-colors border border-transparent hover:border-brand-green/20">
              <div className="w-14 h-14 bg-brand-green text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-green/20">
                <ShieldCheckIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">مقاومة التوتر</h3>
              <p className="text-gray-600 leading-relaxed">
                يساعد الكورتيزول الطبيعي في الجسم على التوازن، مما يقلل من مشاعر القلق والتوتر اليومي.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-green-50 transition-colors border border-transparent hover:border-brand-green/20">
              <div className="w-14 h-14 bg-brand-accent text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-accent/20">
                <MoonIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">نوم عميق ومريح</h3>
              <p className="text-gray-600 leading-relaxed">
                تساعد الخصائص المهدئة للأشواغاندا على تحسين جودة النوم والاستيقاظ بنشاط وحيوية.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-green-50 transition-colors border border-transparent hover:border-brand-green/20">
              <div className="w-14 h-14 bg-blue-500 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
                <LeafIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">طاقة وتركيز</h3>
              <p className="text-gray-600 leading-relaxed">
                تعزز الأداء الذهني والبدني وتزيد من القدرة على التحمل خلال اليوم.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Ingredients / Info */}
      <section className="py-20 bg-brand-green text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">مكونات طبيعية 100%</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                <p className="text-lg text-brand-light">مستخلص جذور الأشواغاندا النقي (KSM-66)</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                <p className="text-lg text-brand-light">خالٍ من الغلوتين والمواد الحافظة</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                <p className="text-lg text-brand-light">مناسب للنباتيين</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/3 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
            <div className="text-center">
              <span className="text-5xl font-bold text-brand-accent block mb-2">60</span>
              <span className="text-xl text-white opacity-90">قرص في العبوة</span>
              <div className="w-full h-px bg-white/20 my-6"></div>
              <p className="mb-6">يكفي لمدة شهر كامل من الاستخدام المنتظم لنتائج مذهلة.</p>
              <button onClick={scrollToOrder} className="w-full bg-white text-brand-green font-bold py-3 rounded-lg hover:bg-brand-light transition-colors">
                اطلب العرض
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <OrderForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-black text-white tracking-tighter mb-6">
            NutriMax<span className="text-brand-accent">.</span>
          </div>
          <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">اتصل بنا</a>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} NutriMax. جميع الحقوق محفوظة. <br/>
            هذا المنتج مكمل غذائي وليس دواء.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;