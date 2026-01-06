
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Milk from './pages/Milk';
import CowWelfare from './pages/CowWelfare';
import Biogas from './pages/Biogas';
import Sanskrit from './pages/Sanskrit';
import DigitalCulture from './pages/DigitalCulture';
import Impact from './pages/Impact';
import Partnerships from './pages/Partnerships';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/milk" element={<Milk />} />
        <Route path="/cow-welfare" element={<CowWelfare />} />
        <Route path="/biogas" element={<Biogas />} />
        <Route path="/sanskrit" element={<Sanskrit />} />
        <Route path="/digital-culture" element={<DigitalCulture />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/partnerships" element={<Partnerships />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
