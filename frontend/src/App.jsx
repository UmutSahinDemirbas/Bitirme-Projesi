import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './Dashboard/Dashboard';
import Register from './Auth/Register';
import Signin from './Auth/SignIn';

function App() {
  return (
    <Router>
      <div>
        <div style={{ backgroundColor: '#2f4f4f', padding: '10px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ color: '#ffffff' }}>KOÜ Yatay Geçiş</h2>
        </div>
        <Routes>
          {/* Signin bileşenini varsayılan olarak görüntülemek için */}
          <Route path="/" element={<Signin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* Diğer rotalara yönlendirme için */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;