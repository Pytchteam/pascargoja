import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { Layout } from './components/Layout';
import { PageLoader } from './components/PageLoader';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';
import SendLoveHome from './pages/SendLoveHome';
import BusinessShipping from './pages/BusinessShipping';
import ShipFromChina from './pages/ShipFromChina';
import ComplexCargo from './pages/ComplexCargo';
import KnowledgeHub from './pages/KnowledgeHub';
import ArticleDetail from './pages/ArticleDetail';
import ShippingDictionary from './pages/ShippingDictionary';
import Quote from './pages/Quote';
import TrackProcess from './pages/TrackProcess';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        {isLoading ? (
          <PageLoader key="loader" />
        ) : (
          <Layout key="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/send-love-home" element={<SendLoveHome />} />
              <Route path="/business-shipping" element={<BusinessShipping />} />
              <Route path="/ship-from-china" element={<ShipFromChina />} />
              <Route path="/complex-cargo" element={<ComplexCargo />} />
              <Route path="/knowledge-hub" element={<KnowledgeHub />} />
              <Route path="/knowledge-hub/:slug" element={<ArticleDetail />} />
              <Route path="/shipping-dictionary" element={<ShippingDictionary />} />
              <Route path="/quote" element={<Quote />} />
              <Route path="/track-or-update-process" element={<TrackProcess />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
            </Routes>
          </Layout>
        )}
      </AnimatePresence>
    </Router>
  );
}
