import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="contact-page animate-fade-in section">
      <div className="container">
        <div className="text-center mb-xl">
          <h1 className="section-title">Nous <span>Contacter</span></h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Notre équipe est à votre disposition pour toute demande d'information.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ backgroundColor: 'var(--color-bg-card)', padding: '2rem', borderRadius: 'var(--border-radius)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ backgroundColor: 'rgba(245, 166, 35, 0.1)', padding: '1rem', borderRadius: '50%' }}>
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <h3 style={{ marginBottom: '0.25rem' }}>Notre Adresse</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>123 Avenue des Champs-Élysées, Paris, France</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ backgroundColor: 'rgba(245, 166, 35, 0.1)', padding: '1rem', borderRadius: '50%' }}>
                  <Phone className="text-accent" size={24} />
                </div>
                <div>
                  <h3 style={{ marginBottom: '0.25rem' }}>Téléphone</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>+33 1 23 45 67 89</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ backgroundColor: 'rgba(245, 166, 35, 0.1)', padding: '1rem', borderRadius: '50%' }}>
                  <Mail className="text-accent" size={24} />
                </div>
                <div>
                  <h3 style={{ marginBottom: '0.25rem' }}>Email</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>contact@easyloc-service.com</p>
                </div>
              </div>
            </div>
            
            <div style={{ borderRadius: 'var(--border-radius)', overflow: 'hidden', height: '250px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.142047744348!2d2.2965451!3d48.8737917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66f82db4de1e3%3A0xc3fecad97a87e5b2!2sAv.%20des%20Champs-%C3%89lys%C3%A9es%2C%20Paris!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps"
              ></iframe>
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--color-bg-card)', padding: '2.5rem', borderRadius: 'var(--border-radius)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h2 style={{ marginBottom: '2rem' }}>Envoyez-nous un message</h2>
            <form>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div className="form-group">
                  <label className="form-label">Prénom</label>
                  <input type="text" className="form-input" placeholder="Votre prénom" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Nom</label>
                  <input type="text" className="form-input" placeholder="Votre nom" required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-input" placeholder="Votre email" required />
              </div>
              <div className="form-group">
                <label className="form-label">Sujet</label>
                <input type="text" className="form-input" placeholder="Sujet de votre message" required />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-textarea" placeholder="Comment pouvons-nous vous aider ?" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Envoyer le message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
