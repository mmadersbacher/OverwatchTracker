import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// Lazy load page components
const Home = lazy(() => import('./pages/Home'));
const Heroes = lazy(() => import('./pages/Heroes'));
const HeroDetail = lazy(() => import('./pages/HeroDetail'));
const Profile = lazy(() => import('./pages/Profile'));
const Maps = lazy(() => import('./pages/Maps'));

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Navbar />
        <main className="container">
          <Suspense fallback={<div className="loading-spinner">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/heroes" element={<Heroes />} />
              <Route path="/heroes/:heroId" element={<HeroDetail />} />
              <Route path="/profile/:playerId" element={<Profile />} />
              <Route path="/maps" element={<Maps />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </Router>
  );
}

export default App;
