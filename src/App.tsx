import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Reviews from './pages/Reviews';
import Invoices from './pages/Invoices';
import Chat from './pages/Chat';
import Plans from './pages/Plans';
import Login from './pages/Login';
import Guides from './pages/Guides';
import Gateway from './components/Gateway';

function App() {
  return (
    <BrowserRouter>
      <Gateway>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/login" element={<Login />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/transactions" element={<Transactions />} />
          <Route path="/admin/reviews" element={<Reviews />} />
          <Route path="/admin/invoices" element={<Invoices />} />
        </Routes>
      </Gateway>
    </BrowserRouter>
  );
}

export default App;
