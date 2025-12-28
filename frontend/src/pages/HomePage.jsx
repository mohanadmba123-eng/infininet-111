// src/pages/HomePage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mapContainerRef.current && !mapInstanceRef.current) {
      const L = window.L;
      if (!L) return;

      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const lat = 33.5078;
      const lng = 36.2892;
      mapInstanceRef.current = L.map(mapContainerRef.current).setView([lat, lng], 15);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstanceRef.current);

      const homeIcon = L.divIcon({
        className: 'custom-home-icon',
        html: `<div style="background:#1e40af; width:32px; height:32px; border-radius:6px; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold; font-size:16px; box-shadow:0 2px 6px rgba(0,0,0,0.3);">🏠</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32]
      });

      L.marker([lat, lng], { icon: homeIcon })
        .addTo(mapInstanceRef.current)
        .bindPopup(`
          <div dir="rtl" style="font-family: 'Tajawal', sans-serif; font-size:14px; max-width:250px;">
            <h3 style="margin:0 0 8px 0; color:#1e40af;">مكتبنا الرئيسي</h3>
            <p style="margin:0 0 12px 0; line-height:1.5;">
              📍 <strong>دمشق، جسر فكتوريا</strong><br/>
              خلف فندق سمير أميس
            </p>
            <div style="display:flex; gap:6px; margin-top:10px;">
              <a href="https://maps.apple.com/?q=33.5078,36.2892" target="_blank" style="flex:1; background:#1e40af; color:white; text-decoration:none; padding:6px 10px; border-radius:4px; text-align:center; font-size:12px;">اتجاهات</a>
              <a href="tel:0939261612" style="flex:1; background:#10b981; color:white; text-decoration:none; padding:6px 10px; border-radius:4px; text-align:center; font-size:12px;">اتصال</a>
            </div>
            <p style="margin-top:10px; font-size:12px; color:#666;">
              📞 واتساب: <a href="https://wa.me/963112234130" target="_blank" style="color:#10b981;">011 223 4130</a>
            </p>
          </div>
        `);
    }
  }, []);

  const heroBg = '/images/hero-bg.jpg';
  const fallbackBg = 'linear-gradient(135deg, #0ea5e9, #0284c7, #0369a1)';

  return (
    <div className="font-tajawal bg-white" dir="rtl">
      <header className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-gradient-to-r from-cyan-700 to-blue-800 shadow-lg py-2' 
          : 'bg-transparent py-4'
      }`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="bg-cyan-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">I</div>
            <h1 className="text-xl md:text-2xl font-bold tracking-wide text-white">INFININET</h1>
          </div>

          <nav className="hidden md:flex space-x-6 space-x-reverse">
            <a href="#about" className="text-white hover:text-cyan-200 font-medium transition">من نحن</a>
            <a href="#services" className="text-white hover:text-cyan-200 font-medium transition">الخدمات</a>
            <a href="#packages" className="text-white hover:text-cyan-200 font-medium transition">الباقات</a>
            <a href="#team" className="text-white hover:text-cyan-200 font-medium transition">الفريق</a>
            <a href="#contact" className="text-white hover:text-cyan-200 font-medium transition">اتصل بنا</a>
          </nav>

          <button 
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-cyan-500 to-emerald-600 hover:from-cyan-600 hover:to-emerald-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg transition transform hover:scale-105 flex items-center space-x-2 space-x-reverse"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            تسجيل الدخول
          </button>
        </div>
      </header>

      <section 
        className="relative bg-cover bg-center bg-no-repeat min-h-screen flex items-center"
        style={{ 
          backgroundImage: `url("${heroBg}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: fallbackBg
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 max-w-4xl mx-auto leading-tight">
            واي فاي خارجي <span className="text-cyan-300 drop-shadow-lg">عالي السرعة</span> في سوريا
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto font-light">
            اتصل بالعالم بسرعة فائقة، بدون انقطاع، مع دعم فني محلي 24/7.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-cyan-500 to-emerald-600 hover:from-cyan-600 hover:to-emerald-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl transition transform hover:scale-105"
            >
              اختر باقتك الآن ($45+)
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-transparent border-2 border-cyan-300 hover:bg-cyan-500 hover:bg-opacity-20 text-white px-8 py-4 rounded-xl font-bold text-lg transition"
            >
              تواصل معنا
            </button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      <section id="about" className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">من نحن</h2>
            <div className="w-20 h-1 bg-cyan-600 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">INFININET — مزود واي فاي خارجي في سوريا</h3>
              <p className="text-gray-700 mb-4">
                نحن شركة سورية متخصصة في تقديم خدمات الإنترنت عالي السرعة عبر تقنية الواي فاي الخارجي (Outdoor Wi-Fi)، 
                مع تركيز على الجودة، الاستقرار، والدعم الفني الفوري.
              </p>
              <p className="text-gray-700 mb-6">
                منذ تأسيسنا، قمنا بتوصيل أكثر من 300 عميل في دمشق والريف.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-600">300+</div>
                  <div className="text-gray-700">عميل</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">99.5%</div>
                  <div className="text-gray-700">استقرار</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-600">24/7</div>
                  <div className="text-gray-700">دعم فني</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 overflow-hidden shadow-lg border border-cyan-100">
              <img 
                src="/images/about.jpg" 
                alt="فريق INFININET" 
                className="w-full h-64 object-cover rounded-xl"
                onError={(e) => e.target.style.display = 'none'}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">باقات الإنترنت</h2>
            <div className="w-20 h-1 bg-cyan-600 mx-auto mt-4 rounded-full"></div>
            <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
              جميع الباقات تشمل تركيب مجاني + دعم فني غير محدود.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { speed: '4 Mbps', price: '$45', desc: 'مناسب للتصفح، مكالمات فيديو، حتى 2 جهاز', popular: false },
              { speed: '8 Mbps', price: '$50', desc: 'بث HD، ألعاب أونلاين، حتى 5 أجهزة', popular: true },
              { speed: '16 Mbps', price: '$60', desc: 'بث 4K، عمل من المنزل، حتى 10 أجهزة', popular: false },
              { speed: '32 Mbps', price: '$75', desc: 'سرعات عالية جدًا، بث 8K، حتى 20 جهاز', popular: false },
              { speed: 'احترافية', price: '$120', desc: 'Access Point + POE، تركيب احترافي، دعم أولوية', popular: false }
            ].map((pkg, i) => (
              <div key={i} className={`rounded-2xl overflow-hidden border-2 ${pkg.popular ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-gray-200'}`}>
                {pkg.popular && (
                  <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-2 text-center font-bold text-sm">
                    🌟 الأكثر طلبًا
                  </div>
                )}
                <div className={`${pkg.popular ? 'bg-emerald-50' : 'bg-cyan-50'} p-6`}>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{pkg.speed}</div>
                  <div className="text-2xl font-bold text-cyan-700 mb-2">{pkg.price}</div>
                  <p className="text-gray-700 text-sm mb-4">{pkg.desc}</p>
                  <button 
                    onClick={() => navigate('/register')}
                    className={`w-full py-3 rounded-xl font-bold ${
                      pkg.popular 
                        ? 'bg-gradient-to-r from-emerald-500 to-cyan-600 text-white' 
                        : 'bg-gray-800 text-white hover:bg-black'
                    } transition`}
                  >
                    اشترك الآن
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">فريق العمل</h2>
            <div className="w-20 h-1 bg-cyan-600 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'زياد عوض', role: 'المؤسس والمدير', img: '/images/team/ziyad.jpg' },
              { name: 'مهند مهنا', role: 'مهندس شبكات', img: '/images/team/mohanad.jpg' },
              { name: 'هنادي عوض', role: 'دعم فني', img: '/images/team/henadi.jpg' }
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto bg-gradient-to-br from-cyan-200 to-emerald-200 border-2 border-cyan-300 rounded-xl w-40 h-40 flex items-center justify-center mb-4 overflow-hidden shadow-md">
                  <img 
                    src={member.img} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => e.target.parentElement.innerHTML = `<div class="text-cyan-700 font-bold text-lg">${member.name.charAt(0)}</div>`}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-cyan-700 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">اتصل بنا</h2>
            <div className="w-20 h-1 bg-cyan-600 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">موقعنا</h3>
              <div className="bg-gray-100 rounded-xl overflow-hidden shadow mb-8">
                <div 
                  ref={mapContainerRef} 
                  className="h-64 md:h-80 w-full"
                  style={{ minHeight: '300px' }}
                ></div>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4">معلومات الاتصال</h3>
              <div className="space-y-5">
                <div className="flex items-start">
                  <div className="bg-cyan-100 p-3 rounded-lg mt-1 ml-3">
                    <svg className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">واتساب الدعم</h4>
                    <p className="text-gray-700 font-mono text-lg">011 223 4130</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-cyan-100 p-3 rounded-lg mt-1 ml-3">
                    <svg className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">هاتف المبيعات</h4>
                    <p className="text-gray-700 font-mono text-lg">093 926 1612</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-cyan-100 p-3 rounded-lg mt-1 ml-3">
                    <svg className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">البريد الإلكتروني</h4>
                    <p className="text-gray-700">info@infini.net</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-cyan-200">
                <h4 className="font-bold text-gray-800 mb-4 text-center">
                  تابعنا عبر وسائل التواصل
                </h4>
                <div className="flex justify-center space-x-6 space-x-reverse">
                  <div className="bg-white p-4 rounded-xl shadow-lg border-2 border-cyan-300">
                    <img 
                      src="/qrcodes/qr_whatsapp.png" 
                      alt="واتساب الدعم" 
                      className="w-48 h-48 object-contain"
                    />
                    <p className="text-xs text-center mt-2 text-cyan-600 font-bold">
                      واتساب
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow-lg border-2 border-cyan-300">
                    <img 
                      src="/qrcodes/qr_facebook.png" 
                      alt="صفحتنا على فيسبوك" 
                      className="w-48 h-48 object-contain"
                    />
                    <p className="text-xs text-center mt-2 text-cyan-600 font-bold">
                      فيسبوك
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">أرسل استفسارك</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2 text-right">الاسم الكامل</label>
                  <input type="text" className="w-full px-4 py-3 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500" />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-right">رقم الجوال</label>
                  <input type="tel" className="w-full px-4 py-3 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500" />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-right">الرسالة</label>
                  <textarea rows="4" className="w-full px-4 py-3 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500"></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition shadow"
                >
                  إرسال الرسالة
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end space-x-2 space-x-reverse">
                <div className="bg-cyan-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">I</div>
                <span className="font-bold text-xl">INFININET</span>
              </div>
              <p className="text-gray-400 mt-2 text-sm max-w-md">
                مزود خدمة واي فاي خارجي عالي السرعة في سوريا
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-3">
                واتساب الدعم: <span className="font-mono font-bold text-cyan-300">011 223 4130</span>
              </p>
              <p className="text-gray-400 text-sm">
                هاتف المبيعات: <span className="font-mono font-bold text-cyan-300">093 926 1612</span>
              </p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-800 text-center">
            <p>© 2025 INFININET. جميع الحقوق محفوظة. | info@infini.net</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;