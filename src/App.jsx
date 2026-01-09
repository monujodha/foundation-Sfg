import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import CowWelfare from './pages/CowWelfare';
import DigitalCulture from './pages/DigitalCulture';
import Impact from './pages/Impact';
import Partnerships from './pages/Partnerships';
import '@fortawesome/fontawesome-free/css/all.min.css';


function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cow-welfare" element={<CowWelfare />} />
        <Route path="/digital-culture" element={<DigitalCulture />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/partnerships" element={<Partnerships />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
