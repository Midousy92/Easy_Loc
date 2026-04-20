import { Shield, Award, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="about-page animate-fade-in section">
      <div className="container">
        <div className="text-center mb-xl">
          <h1 className="section-title">À propos de <span>Easy Loc</span></h1>
          <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
            L'excellence automobile à votre service. Nous redéfinissons les standards de la location et de la vente de véhicules de luxe.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          <div>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--color-accent)' }}>Notre Histoire</h2>
            <p style={{ marginBottom: '1rem', color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
              Fondée en 2024, Easy Loc Service est née d'une passion commune pour l'automobile d'exception et le service sur mesure. Notre objectif est de rendre l'inaccessible accessible, que ce soit pour une journée spéciale ou pour toute une vie.
            </p>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
              Nous ne proposons pas simplement des voitures, nous offrons une expérience, un statut et une sécurité inébranlable.
            </p>
          </div>
          <div>
             <img 
               src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=800&auto=format&fit=crop" 
               alt="Showroom Easy Loc" 
               style={{ width: '100%', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow-md)', border: '1px solid rgba(255,255,255,0.1)' }} 
             />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div className="feature-card">
            <Award className="feature-icon text-accent" size={40} />
            <h3>Expertise</h3>
            <p>Notre équipe sélectionne rigoureusement chaque véhicule pour vous garantir une qualité irréprochable.</p>
          </div>
          <div className="feature-card">
            <Shield className="feature-icon text-accent" size={40} />
            <h3>Fiabilité</h3>
            <p>Toutes nos voitures sont entretenues par des professionnels agréés et bénéficient d'une garantie totale.</p>
          </div>
          <div className="feature-card">
            <Users className="feature-icon text-accent" size={40} />
            <h3>Service Client</h3>
            <p>Un accompagnement VIP et personnalisé, de votre première recherche à la remise des clés.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
