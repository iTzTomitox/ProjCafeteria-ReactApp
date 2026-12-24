import { useTitle } from '../hooks/useTitle';
import HeroIllustration from './HeroIllustration';
import '../assets/css/HeroSection.css';

const HeroSectionHomePage = () => {
  useTitle();

  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>Café <span>Don Ramón</span></h1>
          <p>
            El aroma de siempre, en el lugar de todos los días. Café tostado con pasión, en granos,
            molido o en cápsulas, para prepararlo en tu casa.
          </p>
          <a href="#catalogo" className="btn btn-dark">Elegir mi café</a>
        </div>
        <HeroIllustration />
      </div>
    </section>
  );
};

export default HeroSectionHomePage;
