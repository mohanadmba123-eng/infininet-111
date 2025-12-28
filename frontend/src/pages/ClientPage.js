// src/pages/ClientPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ClientPage = () => {
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/');
        return;
      }

      try {
        const response = await fetch('http://localhost:5000/api/client/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.success) {
          setUser(data.user);
          setSubscription(data.subscription);
          setInvoices(data.invoices);
        }
      } catch (err) {
        alert('❌ فشل في تحميل البيانات');
        localStorage.removeItem('token');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]); // ✅ أضف navigate إلى deps

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-cyan-600 border-t-transparent"></div>
          <p className="mt-2 text-gray-600">جارٍ تحميل بيانات حسابك...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <header className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="bg-white text-cyan-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">I</div>
            <h1 className="text-xl font-bold tracking-wide">INFININET</h1>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse text-sm">
            <span>مرحبًا، {user?.name}</span>
            <button 
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/');
              }}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg transition flex items-center space-x-1 space-x-reverse"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              خروج
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-5 sticky top-6 border border-cyan-100">
              <div className="text-center mb-6">
                <div className="mx-auto bg-gradient-to-br from-cyan-500 to-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold">
                  {user?.name?.charAt(0) || 'ع'}
                </div>
                <h3 className="font-bold text-gray-800 mt-3 text-lg">{user?.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{user?.phone}</p>
                <p className="text-xs text-gray-500">{user?.region}</p>
              </div>
              
              <nav className="space-y-1">
                <button type="button" className="block w-full text-left bg-cyan-50 text-cyan-700 px-4 py-3 rounded-xl font-medium">
                  لوحة التحكم
                </button>
                <button type="button" className="block w-full text-left text-gray-700 hover:bg-gray-50 px-4 py-3 rounded-xl">
                  الفواتير
                </button>
                <button type="button" className="block w-full text-left text-gray-700 hover:bg-gray-50 px-4 py-3 rounded-xl">
                  الاشتراكات
                </button>
                <button type="button" className="block w-full text-left text-gray-700 hover:bg-gray-50 px-4 py-3 rounded-xl">
                  الدعم الفني
                </button>
              </nav>

              <div className="mt-8 pt-6 border-t border-cyan-100">
                <h4 className="font-medium text-gray-700 mb-3">اتصل بنا</h4>
                <div className="flex justify-center space-x-4 space-x-reverse">
                  <div className="bg-cyan-100 w-10 h-10 rounded-full flex items-center justify-center">
                    <span className="text-cyan-600 text-sm font-bold">W</span>
                  </div>
                  <div className="bg-green-100 w-10 h-10 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm font-bold">F</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">واتساب / فيسبوك</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl shadow-xl p-6 text-white">
              <h2 className="text-2xl font-bold mb-4">ملخّص حسابك</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-black bg-opacity-20 p-4 rounded-xl">
                  <p className="text-cyan-200 text-sm">الحالة</p>
                  <p className={`text-xl font-bold ${subscription?.status === 'نشط' ? 'text-green-300' : 'text-yellow-300'}`}>
                    {subscription?.status || '---'}
                  </p>
                </div>
                <div className="bg-black bg-opacity-20 p-4 rounded-xl">
                  <p className="text-cyan-200 text-sm">السرعة</p>
                  <p className="text-xl font-bold">{subscription?.speed || '---'} Mbps</p>
                </div>
                <div className="bg-black bg-opacity-20 p-4 rounded-xl">
                  <p className="text-cyan-200 text-sm">التاريخ</p>
                  <p className="text-xl font-bold">
                    {subscription?.startDate ? new Date(subscription.startDate).toLocaleDateString('ar-SA') : '---'}
                  </p>
                </div>
                <div className="bg-black bg-opacity-20 p-4 rounded-xl">
                  <p className="text-cyan-200 text-sm">ينتهي في</p>
                  <p className="text-xl font-bold text-red-200">
                    {subscription?.endDate ? new Date(subscription.endDate).toLocaleDateString('ar-SA') : '---'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-cyan-100">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-xl font-bold text-gray-800">الفواتير الأخيرة</h2>
                <button className="text-cyan-600 hover:text-cyan-800 text-sm font-medium">
                  عرض الكل
                </button>
              </div>
              
              {invoices.length === 0 ? (
                <p className="text-gray-500 text-center py-4">لا توجد فواتير حالياً</p>
              ) : (
                <div className="space-y-3">
                  {invoices.map((inv) => (
                    <div key={inv.id} className="flex justify-between items-center p-4 border border-cyan-200 rounded-xl">
                      <div>
                        <p className="font-medium text-gray-800">{inv.month}</p>
                        <p className="text-sm text-gray-600">
                          الحالة: 
                          <span className={`mr-1 font-medium ${
                            inv.status === 'مدفوع' ? 'text-green-600' : 
                            inv.status === 'مستحق' ? 'text-cyan-600' : 'text-red-600'
                          }`}>
                            {inv.status}
                          </span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{inv.amount}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
                <h3 className="font-bold text-red-800 text-lg">🚨 إبلاغ عن انقطاع</h3>
                <button 
                  onClick={() => alert('تم إرسال البلاغ')}
                  className="mt-3 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg font-medium w-full transition shadow"
                >
                  أبلغ الآن
                </button>
              </div>
              
              <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-5">
                <h3 className="font-bold text-cyan-800 text-lg">📞 دعم فني 24/7</h3>
                <p className="text-cyan-700 text-sm mt-2 mb-4">
                  واتساب: <strong className="font-mono">011 223 4130</strong>
                </p>
                <button 
                  onClick={() => window.open('https://wa.me/963112234130', '_blank')}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg font-medium w-full transition shadow"
                >
                  تواصل عبر واتساب
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end space-x-2 space-x-reverse">
                <div className="bg-cyan-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">I</div>
                <span className="font-bold text-xl">INFININET</span>
              </div>
              <p className="text-gray-400 mt-2 text-sm max-w-md">
                مزود خدمة واي فاي خارجي عالي السرعة في سوريا.
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-3">تابعنا عبر رموز الاستجابة السريعة</p>
              <div className="flex justify-center space-x-6 space-x-reverse">
                <div className="bg-white p-4 rounded-xl shadow-lg border-2 border-cyan-200">
                  <img 
                    src="/qrcodes/qr_whatsapp.png" 
                    alt="واتساب الدعم" 
                    className="w-48 h-48 object-contain"
                  />
                  <p className="text-xs text-center mt-2 text-cyan-600 font-bold">واتساب الدعم</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-lg border-2 border-cyan-200">
                  <img 
                    src="/qrcodes/qr_facebook.png" 
                    alt="فيسبوك" 
                    className="w-48 h-48 object-contain"
                  />
                  <p className="text-xs text-center mt-2 text-cyan-600 font-bold">فيسبوك</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ClientPage;