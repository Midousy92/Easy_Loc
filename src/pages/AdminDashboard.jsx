import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, LogOut, X } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  // State pour le formulaire
  const [formData, setFormData] = useState({
    name: '', brand: '', type: '', status: 'location',
    pricePerDay: '', priceSale: '', image: '', fuel: 'Essence',
    transmission: 'Automatique', year: 2024, mileage: '', description: ''
  });

  const navigate = useNavigate();
  const token = localStorage.getItem('adminToken');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchVehicles();
  }, [token, navigate]);

  const fetchVehicles = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/cars?all=true');
      const data = await res.json();
      setVehicles(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce véhicule ?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/cars/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        setVehicles(vehicles.filter(v => v.id !== id));
      } else {
        alert('Erreur lors de la suppression');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/login');
  };

  // Ajout de state pour le fichier
  const [imageFile, setImageFile] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'pricePerDay' || key === 'priceSale' || key === 'year') {
           if (formData[key]) data.append(key, parseInt(formData[key]));
        } else {
           data.append(key, formData[key]);
        }
      });
      if (imageFile) {
        data.append('imageFile', imageFile);
      } else if (!formData.image) {
        alert("Veuillez fournir une image (Fichier ou URL).");
        return;
      }

      const res = await fetch('http://localhost:5000/api/cars', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: data
      });

      if (res.ok) {
        setShowForm(false);
        setFormData({
          name: '', brand: '', type: '', status: 'location',
          pricePerDay: '', priceSale: '', image: '', fuel: 'Essence',
          transmission: 'Automatique', year: 2024, mileage: '', description: ''
        }); 
        setImageFile(null);
        fetchVehicles(); 
      } else {
        alert("Erreur lors de l'ajout.");
      }
    } catch (err) {
      console.error(err);
      alert("Erreur serveur.");
    }
  };

  if (loading) return <div className="text-center section mt-lg"><h3>Chargement...</h3></div>;

  return (
    <div className="admin-page section animate-fade-in">
      <div className="container">
        <div className="admin-header">
          <h2>Dashboard <span>Administrateur</span></h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
              {showForm ? <><X size={18} /> Annuler</> : <><Plus size={18} /> Ajouter Véhicule</>}
            </button>
            <button onClick={handleLogout} className="btn btn-outline"><LogOut size={18} /> Déconnexion</button>
          </div>
        </div>

        {showForm && (
          <div className="admin-form-container mt-md mb-lg">
            <h3>Ajouter un nouveau véhicule</h3>
            <form onSubmit={handleAddSubmit} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Nom du véhicule</label>
                  <input type="text" name="name" className="form-input" value={formData.name} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Marque</label>
                  <input type="text" name="brand" className="form-input" value={formData.brand} onChange={handleInputChange} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Catégorie (Sport, SUV, etc.)</label>
                  <input type="text" name="type" className="form-input" value={formData.type} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Statut</label>
                  <select name="status" className="form-input" value={formData.status} onChange={handleInputChange}>
                    <option value="location">Location</option>
                    <option value="vente">Vente</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Prix / Jour (€) - <i>Pour location</i></label>
                  <input type="number" name="pricePerDay" className="form-input" value={formData.pricePerDay} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Prix de vente (€) - <i>Pour vente</i></label>
                  <input type="number" name="priceSale" className="form-input" value={formData.priceSale} onChange={handleInputChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Carburant</label>
                  <select name="fuel" className="form-input" value={formData.fuel} onChange={handleInputChange}>
                    <option value="Essence">Essence</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Électrique">Électrique</option>
                    <option value="Hybride">Hybride</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Boîte de vitesse</label>
                  <select name="transmission" className="form-input" value={formData.transmission} onChange={handleInputChange}>
                    <option value="Automatique">Automatique</option>
                    <option value="Manuelle">Manuelle</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Année</label>
                  <input type="number" name="year" className="form-input" value={formData.year} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Kilométrage (ex: 15,000 km)</label>
                  <input type="text" name="mileage" className="form-input" value={formData.mileage} onChange={handleInputChange} required />
                </div>
              </div>

              <div className="form-group" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <label className="form-label">Importer une image depuis votre machine</label>
                  <input type="file" accept="image/*" onChange={handleFileChange} className="form-input" style={{ padding: '0.75rem' }} />
                </div>
                <div style={{ color: 'var(--color-text-muted)', marginTop: '20px' }}>OU</div>
                <div style={{ flex: 1 }}>
                  <label className="form-label">URL de l'image (Lien internet)</label>
                  <input type="text" name="image" className="form-input" value={formData.image} onChange={handleInputChange} disabled={!!imageFile} placeholder={imageFile ? "Fichier sélectionné" : "https://..."} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description du véhicule</label>
                <textarea name="description" className="form-textarea" value={formData.description} onChange={handleInputChange} required></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100">Enregistrer le véhicule</button>
            </form>
          </div>
        )}

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Nom</th>
                <th>Marque</th>
                <th>Status</th>
                <th>Prix</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map(car => (
                <tr key={car.id}>
                  <td>{car.id}</td>
                  <td>
                    <img src={car.image} alt={car.name} style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                  </td>
                  <td><strong>{car.name}</strong></td>
                  <td>{car.brand}</td>
                  <td><span className={`status-badge ${car.status}`}>{car.status}</span></td>
                  <td>{car.status === 'location' ? `${car.pricePerDay}€/j` : `${car.priceSale?.toLocaleString() || ''}€`}</td>
                  <td>
                    <button onClick={() => handleDelete(car.id)} className="btn-action delete" title="Supprimer">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {vehicles.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-md">Aucun véhicule dans la BDD.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
