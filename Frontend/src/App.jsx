import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import NewArrivals from './pages/NewArrivals';
import BestSellers from './pages/BestSellers';
import Clothing from './pages/Clothing';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <TopBar />
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/new-arrivals" element={<NewArrivals />} />
          <Route path="/bestseller" element={<BestSellers />} />
          <Route path="/clothing" element={<Clothing />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
