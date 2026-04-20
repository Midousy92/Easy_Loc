import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, Calendar, Settings, Fuel, Gauge } from 'lucide-react';
import './Details.css';

const Details = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [bookingStatus, setBookingStatus] = useState(''); // 'success', 'error', 'loading'
  
  const [bookingForm, setBookingForm] = useState({
    prenom: '', nom: '', email: '', startDate: '', endDate: ''
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/cars/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(data => {
        setCar(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm({ ...bookingForm, [name]: value });
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingStatus('loading');
    
    // Si c'est une vente, on s'assure de ne pas envoyer de dates qui poseraient problème, 
    // ou on bypass tout simplement pour l'instant et on garde la même route.
    
    try {
      const res = await fetch(`http://localhost:5000/api/cars/${id}/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingForm)
      });
      
      if (res.ok) {
        setBookingStatus('success');
        setBookingForm({ prenom: '', nom: '', email: '', startDate: '', endDate: '' });
      } else {
        setBookingStatus('error');
      }
    } catch (err) {
      console.error(err);
      setBookingStatus('error');
    }
  };

  if (loading) {
    return <div className="section container text-center" style={{ marginTop: '100px' }}><h3>Chargement du véhicule...</h3></div>;
  }

  if (error || !car) {
    return (
      <div className="section container text-center" style={{ marginTop: '100px' }}>
        <h2>Véhicule introuvable</h2>
        <Link to="/" className="btn btn-primary mt-md">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <div className="details-page animate-fade-in section">
      <div className="container">
        <Link to={car.status === 'location' ? '/location' : '/vente'} className="back-link mb-lg">
          <ArrowLeft size={20} /> Retour au catalogue
        </Link>

        <div className="details-grid">
          <div className="details-image-container">
            <img src={car.image} alt={car.name} className="details-image" />
          </div>

          <div className="details-info-container">
            <div className="badge mb-sm">{car.status === 'location' ? 'Location' : 'Vente'}</div>
            <h1 className="details-title">{car.name}</h1>
            <p className="details-brand text-accent">{car.brand}</p>
            
            <div className="details-price mb-lg">
              {car.status === 'location' ? (
                <h2>{car.pricePerDay}€ <span>/ jour</span></h2>
              ) : (
                <h2>{car.priceSale.toLocaleString()}€</h2>
              )}
            </div>

            <div className="details-description mb-lg">
              <h3>Description</h3>
              <p>{car.description}</p>
            </div>

            <div className="details-specs mb-lg">
              <h3>Caractéristiques</h3>
              <div className="specs-grid">
                <div className="spec-item">
                  <Calendar className="text-accent" size={24} />
                  <div>
                    <span className="spec-label">Année</span>
                    <span className="spec-value">{car.year}</span>
                  </div>
                </div>
                <div className="spec-item">
                  <Settings className="text-accent" size={24} />
                  <div>
                    <span className="spec-label">Transmission</span>
                    <span className="spec-value">{car.transmission}</span>
                  </div>
                </div>
                <div className="spec-item">
                  <Fuel className="text-accent" size={24} />
                  <div>
                    <span className="spec-label">Carburant</span>
                    <span className="spec-value">{car.fuel}</span>
                  </div>
                </div>
                <div className="spec-item">
                  <Gauge className="text-accent" size={24} />
                  <div>
                    <span className="spec-label">Kilométrage</span>
                    <span className="spec-value">{car.mileage}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="details-action">
              <h3>Intéressé(e) ?</h3>
              
              {bookingStatus === 'success' && (
                <div style={{ backgroundColor: 'rgba(46, 204, 113, 0.2)', color: '#2ecc71', padding: '15px', borderRadius: '8px', marginBottom: '15px', fontSize: '0.9rem' }}>
                  Demande validée ! Un e-mail de confirmation vous a été envoyé.
                </div>
              )}
              
              {bookingStatus === 'error' && (
                <div style={{ backgroundColor: 'rgba(231, 76, 60, 0.2)', color: '#e74c3c', padding: '15px', borderRadius: '8px', marginBottom: '15px', fontSize: '0.9rem' }}>
                  Une erreur s'est produite.
                </div>
              )}

              <form className="contact-form mt-md" onSubmit={handleBookingSubmit}>
                <div className="form-group">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <input type="text" name="prenom" className="form-input" placeholder="Prénom" value={bookingForm.prenom} onChange={handleInputChange} required />
                    <input type="text" name="nom" className="form-input" placeholder="Nom" value={bookingForm.nom} onChange={handleInputChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <input type="email" name="email" className="form-input" placeholder="Votre adresse email" value={bookingForm.email} onChange={handleInputChange} required />
                </div>
                {car.status === 'location' && (
                  <div className="form-group" style={{ display: 'flex', gap: '1rem', flexDirection: 'column' }}>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '-10px' }}>Période de location (Début - Fin)</label>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <input type="date" name="startDate" className="form-input" required title="Date de début" value={bookingForm.startDate} onChange={handleInputChange} />
                      <input type="date" name="endDate" className="form-input" required title="Date de fin" value={bookingForm.endDate} onChange={handleInputChange} />
                    </div>
                  </div>
                )}
                <button type="submit" className="btn btn-primary w-100" disabled={bookingStatus === 'loading'}>
                  {bookingStatus === 'loading' ? 'Traitement...' : (car.status === 'location' ? 'Réserver maintenant' : 'Demander des informations')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
