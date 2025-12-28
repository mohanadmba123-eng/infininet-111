// src/App.js
import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ClientPage from './pages/ClientPage';
import RegisterPage from './pages/RegisterPage';
import AdminPage from './pages/AdminPage';
import TechnicianPage from './pages/TechnicianPage';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  if (!token || !userStr) return <Navigate to="/login" replace />;

  try {
    const user = JSON.parse(userStr);
    if (!allowedRoles.includes(user.role)) {
      alert('غير مسموح بالوصول');
      localStorage.clear();
      return <Navigate to="/login" replace />;
    }
    return children;
  } catch (err) {
    localStorage.clear();
    return <Navigate to="/login" replace />;
  }
};

function App() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password })
      });
      const data = await response.json();
      
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        switch (data.user.role) {
          case 'admin': navigate('/admin'); break;
          case 'technician': navigate('/technician'); break;
          case 'client': navigate('/client'); break;
          default: navigate('/');
        }
      } else {
        setError(data.error || 'فشل في تسجيل الدخول');
      }
    } catch (err) {
      setError('حدث خطأ، يرجى المحاولة لاحقًا');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      
      <Route 
        path="/login" 
        element={
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 to-blue-100 p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-cyan-200">
              <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 h-2"></div>
              
              <div className="p-8">
                <div className="text-center mb-6">
                  <div className="mx-auto bg-cyan-500 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl">I</div>
                  <h1 className="text-3xl font-bold text-gray-800 mt-4">INFININET</h1>
                  <p className="text-gray-600 mt-1">مزود خدمة واي فاي خارجي</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm text-center">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-gray-700 mb-2 text-right">رقم الجوال</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                      placeholder="09XXXXXXXX"
                      disabled={loading}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 text-right">كلمة المرور</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                      placeholder="أدخل كلمة المرور"
                      disabled={loading}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-emerald-600 hover:from-cyan-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        جاري التحميل...
                      </>
                    ) : (
                      'تسجيل الدخول'
                    )}
                  </button>

                  <div className="pt-4 border-t border-cyan-100">
                    <p className="text-center text-gray-600 text-sm">
                      لا تملك حسابًا بعد؟
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('/register')}
                      className="mt-3 w-full bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white font-medium py-2.5 px-4 rounded-lg transition shadow flex items-center justify-center space-x-2 space-x-reverse"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                      </svg>
                      <span className="font-bold">أنشئ حسابك الآن</span>
                    </button>
                  </div>
                </form>

                <div className="mt-6 text-center text-gray-600 text-sm">
                  <p>واتساب الدعم: <span className="font-mono font-bold text-cyan-600">011 223 4130</span></p>
                  <p className="mt-1">هاتف المبيعات: <span className="font-mono font-bold text-cyan-600">093 926 1612</span></p>
                </div>

                <div className="mt-8 pt-6 border-t border-cyan-100 text-center">
                  <button
                    onClick={() => navigate('/')}
                    className="text-cyan-600 hover:text-cyan-800 text-sm font-medium flex items-center justify-center mx-auto"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    العودة إلى الصفحة الرئيسية
                  </button>
                </div>
              </div>
            </div>
          </div>
        } 
      />

      <Route path="/client" element={<ProtectedRoute allowedRoles={['client']}><ClientPage /></ProtectedRoute>} />
      <Route path="/technician" element={<ProtectedRoute allowedRoles={['technician']}><TechnicianPage /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminPage /></ProtectedRoute>} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;