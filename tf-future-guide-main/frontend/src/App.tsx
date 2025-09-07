import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/footer';
import Home from './pages/Home';
import CareerPage from './pages/CareerPage';
import QuizPage from './pages/QuizPage';
import Universities from './pages/Universities';
import ResourcesPage from './/pages/ResourcesPage';
import About from './pages/About';



const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/careers" element={<CareerPage />} />
        <Route path="/universities" element={<Universities />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/About" element={<About />} />
      </Routes>
      <Footer />
      
    </Router>
    
  );
};

export default App;
