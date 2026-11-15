import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';
import DotGrid from './components/DotGrid';
import { ScrollTrigger } from './common/gsap';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

const App = () => {
  const { pathname } = useLocation();

  // Pages remount on navigation, so triggers must re-measure the new layout.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <DotGrid />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <ScrollToTop />
        <main key={pathname} className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Analytics />
      <SpeedInsights />
    </div>
  );
};

export default App;
