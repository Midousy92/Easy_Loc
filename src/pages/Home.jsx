import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Clock, MapPin } from 'lucide-react';
import './Home.css';

const Home = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/cars')
      .then(res => res.json())
      .then(data => {
        setVehicles(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Erreur API:', err);
        setLoading(false);
      });
  }, []);

  const featuredVehicles = vehicles.slice(0, 3);

  if (loading) return <div className="section text-center" style={{ marginTop: '100px' }}><h3>Chargement des véhicules...</h3></div>;

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero" style={{ backgroundImage: "linear-gradient(rgba(5, 10, 21, 0.7), rgba(5, 10, 21, 0.9)), url('/hero_car.png')" }}>
        <div className="container hero-content">
          <h1>L'Excellence <span className="text-accent">Automobile</span> à votre Portée</h1>
          <p>Découvrez notre collection de véhicules premium pour la location et la vente. Une expérience sur mesure pour les passionnés.</p>
          <div className="hero-buttons">
            <Link to="/location" className="btn btn-primary">Louer maintenant <ArrowRight size={18} /></Link>
            <Link to="/vente" className="btn btn-outline">Acheter un véhicule</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <Shield className="feature-icon text-accent" size={40} />
              <h3>Confiance & Sécurité</h3>
              <p>Des véhicules rigoureusement inspectés et une assurance tous risques incluse.</p>
            </div>
            <div className="feature-card">
              <Star className="feature-icon text-accent" size={40} />
              <h3>Qualité Premium</h3>
              <p>Un catalogue soigneusement sélectionné des meilleures marques mondiales.</p>
            </div>
            <div className="feature-card">
              <Clock className="feature-icon text-accent" size={40} />
              <h3>Service 24/7</h3>
              <p>Une assistance dédiée disponible à tout moment pour nos clients.</p>
            </div>
            <div className="feature-card">
              <MapPin className="feature-icon text-accent" size={40} />
              <h3>Livraison sur mesure</h3>
              <p>Votre véhicule livré là où vous le souhaitez, quand vous le souhaitez.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles Section */}
      <section className="section featured-vehicles">
        <div className="container">
          <h2 className="section-title">Véhicules <span>Populaires</span></h2>
          <div className="vehicles-grid">
            {featuredVehicles.map((car) => (
              <div key={car.id} className="vehicle-card">
                <div className="vehicle-img-container">
                  <img src={car.image} alt={car.name} className="vehicle-img" />
                  <div className="vehicle-badge">{car.status === 'location' ? 'Location' : 'Vente'}</div>
                </div>
                <div className="vehicle-info">
                  <h3 className="vehicle-name">{car.name}</h3>
                  <div className="vehicle-specs">
                    <span>{car.fuel}</span> • <span>{car.transmission}</span> • <span>{car.year}</span>
                  </div>
                  <div className="vehicle-price">
                    {car.status === 'location' ? (
                      <>À partir de <strong>{car.pricePerDay}€</strong> / jour</>
                    ) : (
                      <>Prix : <strong>{car.priceSale.toLocaleString()}€</strong></>
                    )}
                  </div>
                  <Link to={`/vehicule/${car.id}`} className="btn btn-outline w-100 mt-md text-center">Voir les détails</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-lg">
            <Link to="/location" className="btn btn-primary d-inline-flex">Voir tous nos véhicules <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title">Ce que disent nos <span>Clients</span></h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#F5A623" color="#F5A623" />)}
              </div>
              <p>"Une expérience incroyable du début à la fin. La voiture était dans un état impeccable et le service client très professionnel."</p>
              <h4>- Marc D.</h4>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#F5A623" color="#F5A623" />)}
              </div>
              <p>"J'ai acheté ma Porsche via Easy Loc Service et je referais confiance sans hésiter. Accompagnement premium."</p>
              <h4>- Sophie L.</h4>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#F5A623" color="#F5A623" />)}
              </div>
              <p>"Meilleure agence de location. Des modèles exclusifs qu'on ne trouve nulle part ailleurs à ces tarifs."</p>
              <h4>- Thomas R.</h4>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
