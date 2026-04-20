import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import '../pages/Home.css'; 
import './Catalogue.css';

const Catalogue = ({ type }) => {
  const [initialVehicles, setInitialVehicles] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBrand, setFilterBrand] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/cars')
      .then(res => res.json())
      .then(data => {
        setInitialVehicles(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (loading) return;
    
    // Filter by type (vente or location)
    let filtered = initialVehicles.filter(v => v.status === type);
    
    // Apply search
    if (searchTerm) {
      filtered = filtered.filter(v => v.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // Apply brand filter
    if (filterBrand !== 'all') {
      filtered = filtered.filter(v => v.brand === filterBrand);
    }

    setVehicles(filtered);
  }, [type, searchTerm, filterBrand, initialVehicles, loading]);

  const brands = ['all', ...new Set(initialVehicles.filter(v => v.status === type).map(v => v.brand))];

  return (
    <div className="catalogue-page animate-fade-in section">
      <div className="container">
        <div className="catalogue-header text-center mb-xl">
          <h1 className="section-title">
            Notre catalogue de <span>{type === 'location' ? 'Location' : 'Vente'}</span>
          </h1>
          <p>Trouvez le véhicule qui correspond parfaitement à vos attentes parmi notre sélection premium.</p>
        </div>

        <div className="filters-container mb-lg">
          <div className="search-box">
            <Search size={20} className="text-muted" />
            <input 
              type="text" 
              placeholder="Rechercher un modèle..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-select-wrapper">
            <Filter size={20} className="text-muted filter-icon" />
            <select 
              className="filter-select" 
              value={filterBrand} 
              onChange={(e) => setFilterBrand(e.target.value)}
            >
              <option value="all">Toutes les marques</option>
              {brands.filter(b => b !== 'all').map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>
        </div>

        {vehicles.length === 0 ? (
          <div className="no-results text-center py-xl">
            <h3>Aucun véhicule trouvé</h3>
            <p>Essayez de modifier vos critères de recherche.</p>
          </div>
        ) : (
          <div className="vehicles-grid">
            {vehicles.map((car) => (
              <div key={car.id} className="vehicle-card">
                <div className="vehicle-img-container">
                  <img src={car.image} alt={car.name} className="vehicle-img" />
                </div>
                <div className="vehicle-info">
                  <h3 className="vehicle-name">{car.name}</h3>
                  <div className="vehicle-specs">
                     <span>{car.fuel}</span> • <span>{car.transmission}</span> • <span>{car.year}</span>
                  </div>
                  <div className="vehicle-price">
                    {type === 'location' ? (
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
        )}
      </div>
    </div>
  );
};

export default Catalogue;
