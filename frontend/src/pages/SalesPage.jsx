// src/pages/SalesPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SalesPage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (!token || !userData) {
      navigate('/login');
      return;
    }

    try {
      const userObj = JSON.parse(userData);
      setUser(userObj);
    } catch (err) {
      navigate('/login');
    } finally {
      setLoading(false);
    }
  }, [navigate]); // ✅ أضف navigate إلى deps

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-cyan-600 border-t-transparent"></div>
          <p className="mt-2 text-gray-600">جارٍ تحميل نقاط البيع...</p>
        </div>
      </div>
    );
  }

  const salesPoints = [
    { region: 'دمشق - المزة', contact: '093 926 1612', status: 'نشط' },
    { region: 'دمشق - برزة', contact: '099 536 6633', status: 'نشط' },
    { region: 'ريف دمشق - دوما', contact: '094 444 1122', status: 'قيد الإعداد' },
    { region: 'حلب - الجديدة', contact: '095 555 2233', status: 'قيد الإعداد' }
  ];

  const offers = [
    { title: 'اشتراك عائلي', desc: '2 اشتراك = خصم 10%', price: '$85' },
    { title: 'مكتب صغير', desc: '4 اشتراكات = خصم 15%', price: '$170' },
    { title: 'مطعم/مقهى', desc: '8 اشتراكات + تركيب مجاني', price: '$340' }
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <header className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="bg-white text-cyan-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">I</div>
            <h1 className="text-xl font-bold tracking-wide">INFININET - نقاط البيع</h1>
          </div>
          <button 
            onClick={() => {
              localStorage.clear();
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
      </header>

      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">نقاط البيع والخدمات</h1>

        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">نقاط البيع حسب المنطقة</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المنطقة</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المسؤول</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {salesPoints.map((point, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{point.region}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{point.contact}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        point.status === 'نشط' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {point.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg">
                        طلب تركيب
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-cyan-800 mb-4">تعديل السرعة</h3>
            <div className="flex space-x-3 space-x-reverse">
              <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg font-medium">
                تنقيص السرعة
              </button>
              <button className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded-lg font-medium">
                رفع السرعة
              </button>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-green-800 mb-4">دفع الفاتورة</h3>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold">
              ادفع الآن عبر واتساب أو كاش
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">عروض الاشتراك المتعدد</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {offers.map((offer, i) => (
              <div key={i} className="border border-cyan-200 rounded-lg p-4">
                <h3 className="font-bold text-cyan-600">{offer.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{offer.desc}</p>
                <div className="mt-3 text-lg font-bold text-cyan-700">{offer.price}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p>© 2025 INFININET — نقاط البيع</p>
        </div>
      </div>
    </div>
  );
};

export default SalesPage;