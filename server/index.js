const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const path = require('path');
const sequelize = require('./db');
const Vehicle = require('./models/Vehicle');
const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'easy_loc_super_secret_key';

app.use(cors());
app.use(express.json());

// Serve uploads folder statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/') // Set the folder
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// Synchronize database
sequelize.sync().then(() => console.log('Connexion SQLite établie.'));

// Middleware d'authentification
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Accès refusé. Token manquant.' });
  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Token invalide' });
  }
};

// --- ROUTES AUTHENTIFICATION ---
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Identifiants invalides' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: 'Identifiants invalides' });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, role: user.role });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la connexion' });
  }
});

const { Op } = require('sequelize'); // Import Op to handle queries
const mailer = require('./mailer');

// --- ROUTES VEHICULES (CLIENT) ---
app.get('/api/cars', async (req, res) => {
  try {
    const cars = await Vehicle.findAll({
      where: {
        [Op.or]: [
          { availableUntil: null },
          { availableUntil: { [Op.lt]: new Date() } } // Only cars available right now
        ]
      }
    });

    // We can also fetch the exact date or provide a way to see ALL vehicles if we pass a query param like ?all=true
    if(req.query.all === 'true') {
      const allCars = await Vehicle.findAll();
      return res.json(allCars);
    }
    
    res.json(cars);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des véhicules' });
  }
});

app.get('/api/cars/:id', async (req, res) => {
  try {
    const car = await Vehicle.findByPk(req.params.id);
    if (car) res.json(car);
    else res.status(404).json({ error: 'Véhicule introuvable' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération du véhicule' });
  }
});

// --- ROUTE RÉSERVATION ---
app.post('/api/cars/:id/book', async (req, res) => {
  try {
    const carId = req.params.id;
    const { prenom, nom, email, startDate, endDate } = req.body;

    const car = await Vehicle.findByPk(carId);
    if (!car) {
      return res.status(404).json({ error: 'Véhicule introuvable' });
    }

    // Set availableUntil to endDate marking it as unavailable
    // Ensure endDate is an actual Date
    car.availableUntil = new Date(endDate);
    await car.save();

    // Trigger Email Asynchronously
    mailer.sendBookingEmail(email, prenom, nom, car.name, startDate, endDate);

    res.status(200).json({ success: true, message: 'Réservation validée et E-mail envoyé !' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur lors de la réservation' });
  }
});

// --- ROUTES PROTEGEES (ADMIN) ---
// Add upload.single('imageFile') middleware here
app.post('/api/cars', authMiddleware, upload.single('imageFile'), async (req, res) => {
  try {
    const carData = { ...req.body };
    
    // If a file was uploaded, use its URL. Otherwise fallback to the image string passed in body
    if (req.file) {
      carData.image = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    }

    const newCar = await Vehicle.create(carData);
    res.status(201).json(newCar);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Erreur lors de la création du véhicule' });
  }
});

app.put('/api/cars/:id', authMiddleware, upload.single('imageFile'), async (req, res) => {
  try {
    const car = await Vehicle.findByPk(req.params.id);
    if (!car) return res.status(404).json({ error: 'Véhicule introuvable' });
    
    const carData = { ...req.body };
    if (req.file) {
      carData.image = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    }

    await car.update(carData);
    res.json(car);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la modification du véhicule' });
  }
});

app.delete('/api/cars/:id', authMiddleware, async (req, res) => {
  try {
    const car = await Vehicle.findByPk(req.params.id);
    if (!car) return res.status(404).json({ error: 'Véhicule introuvable' });
    
    await car.destroy();
    res.json({ message: 'Véhicule supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la suppression' });
  }
});

// --- CONTACT FORM ---
app.post('/api/contact', (req, res) => {
  const { prenom, nom, email, sujet, message } = req.body;
  console.log(`Message reçu de ${prenom} ${nom}: ${sujet}`);
  res.status(200).json({ success: true, message: 'Message envoyé avec succès' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
