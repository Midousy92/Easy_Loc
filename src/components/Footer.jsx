import { Link } from 'react-router-dom';
import { Car, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="nav-logo mb-md d-inline-flex">
              <Car size={32} className="logo-icon text-accent" />
              <span className="logo-text">EASY <span>LOC</span></span>
            </Link>
            <p className="footer-desc">
              Votre partenaire de confiance pour la location et la vente de véhicules premium. Expérience, luxe et fiabilité à chaque kilomètre.
            </p>
            <div className="social-links mt-md">
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="Twitter">TW</a>
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="LinkedIn">IN</a>
            </div>
          </div>

          <div className="footer-links">
            <h4 className="footer-title">Liens Utiles</h4>
            <ul>
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/location">Location de voitures</Link></li>
              <li><Link to="/vente">Acheter un véhicule</Link></li>
              <li><Link to="/a-propos">À propos de nous</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-title">Contact</h4>
            <ul>
              <li><MapPin size={18} className="text-accent" /> 123 Avenue des Champs-Élysées, Paris</li>
              <li><Phone size={18} className="text-accent" /> +33 1 23 45 67 89</li>
              <li><Mail size={18} className="text-accent" /> contact@easyloc-service.com</li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-title">Newsletter</h4>
            <p>Abonnez-vous pour recevoir nos dernières offres exclusives.</p>
            <form className="newsletter-form mt-md">
              <input type="email" placeholder="Votre adresse email" required className="form-input" />
              <button type="submit" className="btn btn-primary mt-sm w-100">S'abonner</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Easy Loc Service. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
