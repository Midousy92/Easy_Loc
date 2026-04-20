const bcrypt = require('bcryptjs');
const sequelize = require('./db');
const Vehicle = require('./models/Vehicle');
const User = require('./models/User');

const initialVehicles = [
  {
    name: "Mercedes-AMG GT Black Series",
    brand: "Mercedes",
    type: "Sport",
    pricePerDay: 500,
    priceSale: 350000,
    status: "location",
    image: "/hero_car.png",
    fuel: "Essence",
    transmission: "Automatique",
    year: 2023,
    mileage: "12,000 km",
    description: "Une supercar exceptionnelle offrant des performances hors du commun. Parfait pour une expérience de conduite inoubliable."
  },
  {
    name: "Range Rover Autobiography",
    brand: "Land Rover",
    type: "SUV",
    pricePerDay: 300,
    priceSale: 145000,
    status: "location",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0b12?q=80&w=800&auto=format&fit=crop", 
    fuel: "Hybride",
    transmission: "Automatique",
    year: 2024,
    mileage: "5,000 km",
    description: "Le sommet du luxe SUV. Confort absolu, technologie dernière génération et prestance inégalée."
  },
  {
    name: "Porsche 911 Carrera S",
    brand: "Porsche",
    type: "Sport",
    pricePerDay: null,
    priceSale: 130000,
    status: "vente",
    image: "https://images.unsplash.com/photo-1503376713253-71ab51649646?q=80&w=800&auto=format&fit=crop",
    fuel: "Essence",
    transmission: "Automatique",
    year: 2020,
    mileage: "45,000 km",
    description: "Icône de l'automobile sportive. Un comportement routier parfait pour les passionnés."
  },
  {
    name: "Audi RS Q8",
    brand: "Audi",
    type: "SUV",
    pricePerDay: null,
    priceSale: 165000,
    status: "vente",
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=800&auto=format&fit=crop",
    fuel: "Essence",
    transmission: "Automatique",
    year: 2022,
    mileage: "20,000 km",
    description: "Le SUV le plus puissant d'Audi, alliant l'aspect pratique d'un utilitaire aux performances d'une voiture de sport."
  },
  {
    name: "BMW M4 Competition",
    brand: "BMW",
    type: "Sport",
    pricePerDay: 400,
    priceSale: null,
    status: "location",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop",
    fuel: "Essence",
    transmission: "Automatique",
    year: 2023,
    mileage: "8,000 km",
    description: "Une conduite dynamique et agressive avec un moteur puissant qui ne manquera pas de vous faire frissonner."
  },
  {
    name: "Tesla Model S Plaid",
    brand: "Tesla",
    type: "Berline",
    pricePerDay: 250,
    priceSale: 110000,
    status: "vente",
    image: "https://images.unsplash.com/photo-1617704548623-340376564e68?q=80&w=800&auto=format&fit=crop",
    fuel: "Électrique",
    transmission: "Automatique",
    year: 2023,
    mileage: "15,000 km",
    description: "Des accélérations d'un autre monde et une technologie de pointe."
  }
];

const seedDatabase = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Base de données synchronisée et recréée.');
    
    // Ajout du compte Admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({ email: 'admin@easyloc.com', password: hashedPassword });
    console.log('Compte Administrateur généré : admin@easyloc.com / admin123');

    // Ajout des voitures
    await Vehicle.bulkCreate(initialVehicles);
    console.log('Véhicules initialisés avec succès.');
    
    process.exit(0);
  } catch (error) {
    console.error('Erreur lors du seed:', error);
    process.exit(1);
  }
}

seedDatabase();
