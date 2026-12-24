import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import NavBar from './components/NavBar.jsx';
import HeroSectionHomePage from './components/HeroSectionHomePage.jsx';
import ItemListContainer from './components/ItemListContainer.jsx';
import BrewGuide from './components/BrewGuide.jsx';
import ItemDetailContainer from './components/ItemDetailContainer.jsx';
import CartContainer from './components/CartContainer.jsx';
import CheckOut from './components/CheckOut.jsx';
import NotFound from './components/NotFound.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <CartProvider>
      <Toaster
        position="bottom-center"
        toastOptions={{ className: 'toast', duration: 3000 }}
      />
      <ScrollToTop />
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<><HeroSectionHomePage /><ItemListContainer /><BrewGuide /></>} />
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<CartContainer />} />
          <Route path="/checkout" element={<CheckOut />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </CartProvider>
  );
}

export default App;
