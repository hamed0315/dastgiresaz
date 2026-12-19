import Header from './components/Header';
import Hero from './components/Hero';
import Retail from './components/Retail';
import Wholesale from './components/Wholesale';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div dir="rtl" className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Retail />
        <Wholesale />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
