// src/pages/TechnicianPage.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const TechnicianPage = () => {
  const [user, setUser] = useState(null);
  const [outages, setOutages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const navigate = useNavigate();

  const loadOutages = useCallback(async (token) => {
    try {
      const res = await fetch('http://localhost:5000/api/technician/outages', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setOutages(data.outages);
        if (mapInstanceRef.current) {
          updateMap(data.outages);
        } else {
          setTimeout(() => initMap(data.outages), 100);
        }
      }
    } catch (err) {
      alert('❌ فشل في جلب البلاغات');
    }
  }, []);

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const userObj = JSON.parse(localStorage.getItem('user') || '{}');
        setUser(userObj);
        if (userObj.role !== 'technician' && userObj.role !== 'admin') {
          alert('غير مسموح بالوصول');
          localStorage.clear();
          navigate('/login');
          return;
        }
        await loadOutages(token);
      } catch (err) {
        alert('❌ فشل في التحميل');
        localStorage.clear();
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate, loadOutages]);

  const initMap = (data) => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;
    const L = window.L;
    if (!L) return;

    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });

    mapInstanceRef.current = L.map(mapContainerRef.current).setView([33.5138, 36.2765], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapInstanceRef.current);

    updateMap(data);
  };

  const updateMap = (data) => {
    if (!mapInstanceRef.current) return;
    const L = window.L;
    if (!L) return;

    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) mapInstanceRef.current.current.removeLayer(layer);
    });

    data.forEach(outage => {
      let color = '#ff0000';
      if (outage.priority === 'medium') color = '#ffcc00';
      if (outage.priority === 'low') color = '#00cc00';

      const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="background:${color}; width:24px; height:24px; border-radius:50%; border:2px solid white; box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const lat = 33.5 + (Math.random() - 0.5) * 0.1;
      const lng = 36.27 + (Math.random() - 0.5) * 0.1;

      L.marker([lat, lng], { icon })
        .addTo(mapInstanceRef.current)
        .bindPopup(`
          <div dir="rtl" style="font-family: 'Tajawal', sans-serif; font-size:14px;">
            <strong>${outage.client}</strong><br/>
            <small>📱 ${outage.phone}</small><br/>
            <span style="color:#666;">${outage.description}</span><br/>
            <button onclick="window.resolveOutage(${outage.id})" 
              style="margin-top:8px; background:#10b981; color:white; border:none; padding:4px 10px; border-radius:4px; font-size:12px; cursor:pointer;">
              تم الإصلاح
            </button>
          </div>
        `);
    });

    window.resolveOutage = (id) => {
      handleResolve(id);
    };
  };

  const handleResolve = async (id) => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/technician/outages/${id}`, {
        method: 'PUT',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: 'resolved' })
      });
      if (res.ok) {
        alert('✅ تم تحديث الحالة بنجاح');
        loadOutages(token);
      } else {
        const err = await res.json();
        alert('❌ ' + (err.error || 'فشل في التحديث'));
      }
    } catch (err) {
      alert('❌ خطأ في الاتصال بالخادم');
    }
  };

  const exportToday = async () => {
    setExporting(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/technician/export-today', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'بلاغات_اليوم.xlsx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      alert('❌ فشل في التصدير');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-cyan-600 border-t-transparent"></div>
          <p className="mt-2 text-gray-600">جارٍ تحميل بلاغات الانقطاع...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <header className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="bg-white text-cyan-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">I</div>
            <h1 className="text-xl font-bold tracking-wide">INFININET - لوحة الفني</h1>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse text-sm">
            <span>مرحبًا، {user?.name}</span>
            <button 
              onClick={() => {
                localStorage.clear();
                navigate('/');
              }}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg transition flex items-center space-x-1 space-x-reverse"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              خروج
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">بلاغات الانقطاع النشطة</h1>
          <p className="text-gray-600">إدارة بلاغات العملاء وتحديث حالة الإصلاح</p>
        </div>

        <div className="bg-white rounded-xl shadow p-4 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex gap-2">
              <button
                onClick={() => loadOutages(localStorage.getItem('token'))}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2.5 rounded-lg w-full font-medium transition"
              >
                تطبيق
              </button>
              <button
                onClick={exportToday}
                disabled={exporting}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg font-medium transition"
              >
                {exporting ? 'جاري التصدير...' : 'تصدير اليوم'}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden mb-6">
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            <h3 className="font-bold text-gray-800">خريطة الانقطاعات الحية</h3>
            <p className="text-sm text-gray-600">علامات ملونة: 🔴 عالية، 🟡 متوسطة، 🟢 منخفضة</p>
          </div>
          <div 
            ref={mapContainerRef} 
            className="h-96 w-full" 
            style={{ minHeight: '400px' }}
          ></div>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50 sticky top-14 z-10">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الرقم</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">العميل</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الجوال</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الأولوية</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الوقت</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {outages.length === 0 ? (
                  <tr><td colSpan="6" className="px-6 py-4 text-center text-gray-500">لا توجد بلاغات نشطة</td></tr>
                ) : (
                  outages.map((outage, index) => (
                    <tr key={outage.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{outage.client}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{outage.phone}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs font-semibold rounded-full ${
                          outage.priority === 'high' ? 'bg-red-100 text-red-800' :
                          outage.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {outage.priority === 'high' ? '🔴 عالية' :
                           outage.priority === 'medium' ? '🟡 متوسطة' : '🟢 منخفضة'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{outage.createdAt}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button 
                          onClick={() => handleResolve(outage.id)}
                          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg"
                        >
                          تم الإصلاح
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="bg-gray-50 px-6 py-3 text-sm text-gray-700">
            إجمالي البلاغات: <span className="font-bold">{outages.length}</span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>© 2025 INFININET</p>
        </div>
      </div>
    </div>
  );
};

export default TechnicianPage;