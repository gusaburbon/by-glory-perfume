import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Products } from './components/Products';
import { Reviews } from './components/Reviews';
import { Catalog } from './components/Catalog';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-charcoal">
        <Header />
        <main>
          <Hero />
          <HowItWorks />
          <Products />
          <Reviews />
          <Catalog />
          <CTA />
        </main>
        <Footer />
        </div>
    </LanguageProvider>
  );
}

export default App;
