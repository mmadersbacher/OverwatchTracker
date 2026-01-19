import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Heroes from './pages/Heroes';
import HeroDetail from './pages/HeroDetail';
import Profile from './pages/Profile';
import Maps from './pages/Maps';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/heroes" element={<Heroes />} />
            <Route path="/heroes/:heroId" element={<HeroDetail />} />
            <Route path="/profile/:playerId" element={<Profile />} />
            <Route path="/maps" element={<Maps />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
