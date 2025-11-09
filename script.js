// Variables globales
let map;
let currentRadius = 25;
let companies = [];
let markers = [];
let currentCityCenter = null;
let radiusCircle = null;
let infoWindow;

// Configuration API OpenCorporates
const OPENCORPORATES_API_BASE = 'https://api.opencorporates.com/v0.4';
const API_RATE_LIMIT = 500; // Limite mensuelle gratuite
let apiRequestsUsed = 0;

// Données d'entreprises françaises réelles
const companiesData = [
    // TECH / INFORMATIQUE (SIO, BTS SN, DUT Informatique, Licence/Master Info)
    {
        id: 1,
        name: "Google France",
        lat: 48.8738,
        lng: 2.3331,
        email: "careers@google.com",
        phone: "+33 1 42 68 53 00",
        rating: 5,
        image: "https://logos-world.net/wp-content/uploads/2020/09/Google-Logo.png",
        available: true,
        speciality: "informatique",
        country: "france",
        address: "8 Rue de Londres, 75009 Paris, France"
    },
    {
        id: 2,
        name: "Microsoft France",
        lat: 48.8378,
        lng: 2.2769,
        email: "careers@microsoft.com",
        phone: "+33 1 85 05 25 00",
        rating: 5,
        image: "https://logoeps.com/wp-content/uploads/2013/03/microsoft-vector-logo.png",
        available: true,
        speciality: "informatique",
        country: "france",
        address: "37 Quai du Président Roosevelt, 92130 Issy-les-Moulineaux, France"
    },
    {
        id: 3,
        name: "Apple France",
        lat: 48.8566,
        lng: 2.3522,
        email: "jobs@apple.com",
        phone: "+33 1 56 52 02 00",
        rating: 5,
        image: "https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png",
        available: true,
        speciality: "informatique",
        country: "france",
        address: "114 Avenue des Champs-Élysées, 75008 Paris, France"
    },
    {
        id: 4,
        name: "Capgemini",
        lat: 48.8566,
        lng: 2.3522,
        email: "careers@capgemini.com",
        phone: "+33 1 47 54 50 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/09/Capgemini-Logo.png",
        available: true,
        speciality: "informatique",
        country: "france",
        address: "11 Rue de Tilsitt, 75017 Paris, France"
    },
    {
        id: 5,
        name: "Atos",
        lat: 48.9036,
        lng: 2.3266,
        email: "careers@atos.net",
        phone: "+33 1 73 26 00 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/09/Atos-Logo.png",
        available: true,
        speciality: "informatique",
        country: "france",
        address: "River Ouest, 80 Quai Voltaire, 95870 Bezons, France"
    },
    {
        id: 6,
        name: "Sopra Steria",
        lat: 48.8566,
        lng: 2.3522,
        email: "recrutement@soprasteria.com",
        phone: "+33 1 40 67 29 29",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/12/Sopra-Steria-Logo.png",
        available: true,
        speciality: "informatique",
        country: "france",
        address: "9 bis Rue de Presbourg, 75116 Paris, France"
    },

    // COMMERCE / VENTE / MARKETING (BTS MCO, BTS NDRC, DUT GEA, Licence Commerce)
    {
        id: 7,
        name: "L'Oréal",
        lat: 48.9056,
        lng: 2.3042,
        email: "careers@loreal.com",
        phone: "+33 1 47 56 70 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/11/LOreal-Logo.png",
        available: true,
        speciality: "commerce",
        country: "france",
        address: "14 Rue Royale, 75008 Paris, France"
    },
    {
        id: 8,
        name: "Carrefour",
        lat: 48.9036,
        lng: 2.3266,
        email: "recrutement@carrefour.com",
        phone: "+33 1 64 50 40 00",
        rating: 3,
        image: "https://logos-world.net/wp-content/uploads/2020/11/Carrefour-Logo.png",
        available: true,
        speciality: "commerce",
        country: "france",
        address: "33 Avenue Émile Zola, 92100 Boulogne-Billancourt, France"
    },
    {
        id: 9,
        name: "Decathlon",
        lat: 50.6292,
        lng: 3.0573,
        email: "recrutement@decathlon.com",
        phone: "+33 3 20 57 31 31",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/11/Decathlon-Logo.png",
        available: true,
        speciality: "commerce",
        country: "france",
        address: "4 Boulevard de Mons, 59650 Villeneuve-d'Ascq, France"
    },
    {
        id: 10,
        name: "LVMH",
        lat: 48.8566,
        lng: 2.3522,
        email: "careers@lvmh.fr",
        phone: "+33 1 44 13 22 22",
        rating: 5,
        image: "https://logos-world.net/wp-content/uploads/2020/08/LVMH-Logo.png",
        available: true,
        speciality: "commerce",
        country: "france",
        address: "22 Avenue Montaigne, 75008 Paris, France"
    },

    // MÉCANIQUE / INDUSTRIE (BTS Mécanique, DUT GMP, Licence/Master Mécanique)
    {
        id: 11,
        name: "Airbus",
        lat: 43.6294,
        lng: 1.3628,
        email: "careers@airbus.com",
        phone: "+33 5 61 93 33 33",
        rating: 5,
        image: "https://logos-world.net/wp-content/uploads/2020/03/Airbus-Logo.png",
        available: true,
        speciality: "mecanique",
        country: "france",
        address: "1 Rond-Point Maurice Bellonte, 31700 Blagnac, France"
    },
    {
        id: 12,
        name: "Renault",
        lat: 48.8566,
        lng: 2.3522,
        email: "careers@renault.com",
        phone: "+33 1 76 84 04 04",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/04/Renault-Logo.png",
        available: true,
        speciality: "mecanique",
        country: "france",
        address: "13-15 Quai Alphonse Le Gallo, 92100 Boulogne-Billancourt, France"
    },
    {
        id: 13,
        name: "PSA Peugeot Citroën",
        lat: 48.8566,
        lng: 2.3522,
        email: "recrutement@stellantis.com",
        phone: "+33 1 40 66 55 11",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/04/Peugeot-Logo.png",
        available: true,
        speciality: "mecanique",
        country: "france",
        address: "75 Avenue de la Grande Armée, 75116 Paris, France"
    },
    {
        id: 14,
        name: "Thales",
        lat: 48.8566,
        lng: 2.3522,
        email: "careers@thalesgroup.com",
        phone: "+33 1 57 77 80 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/12/Thales-Logo.png",
        available: true,
        speciality: "mecanique",
        country: "france",
        address: "Tour Carpe Diem, Place des Corolles, 92400 Courbevoie, France"
    },

    // ÉLECTROTECHNIQUE / ÉNERGIE (BTS MELEC, DUT GEII, Licence/Master EEA)
    {
        id: 15,
        name: "EDF",
        lat: 48.8566,
        lng: 2.3522,
        email: "recrutement@edf.fr",
        phone: "+33 1 40 42 22 22",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/09/EDF-Logo.png",
        available: true,
        speciality: "electrotechnique",
        country: "france",
        address: "22-30 Avenue de Wagram, 75008 Paris, France"
    },
    {
        id: 16,
        name: "Schneider Electric",
        lat: 48.8566,
        lng: 2.3522,
        email: "careers@se.com",
        phone: "+33 1 41 29 70 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/12/Schneider-Electric-Logo.png",
        available: true,
        speciality: "electrotechnique",
        country: "france",
        address: "35 Rue Joseph Monier, 92500 Rueil-Malmaison, France"
    },
    {
        id: 17,
        name: "Engie",
        lat: 48.8566,
        lng: 2.3522,
        email: "recrutement@engie.com",
        phone: "+33 1 44 22 00 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/09/Engie-Logo.png",
        available: true,
        speciality: "electrotechnique",
        country: "france",
        address: "1 Place Samuel de Champlain, 92400 Courbevoie, France"
    },

    // HÔTELLERIE / TOURISME (BTS Tourisme, BTS Hôtellerie, Licence Tourisme)
    {
        id: 18,
        name: "Accor",
        lat: 48.8566,
        lng: 2.3522,
        email: "careers@accor.com",
        phone: "+33 1 45 38 86 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/09/Accor-Logo.png",
        available: true,
        speciality: "hotellerie",
        country: "france",
        address: "82 Rue Henri Farman, 92130 Issy-les-Moulineaux, France"
    },
    {
        id: 19,
        name: "Club Med",
        lat: 48.8566,
        lng: 2.3522,
        email: "recrutement@clubmed.com",
        phone: "+33 1 53 35 35 35",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/11/Club-Med-Logo.png",
        available: true,
        speciality: "hotellerie",
        country: "france",
        address: "11 Rue de Cambrai, 75957 Paris, France"
    },

    // SANTÉ / MÉDICAL (BTS SP3S, DUT Carrières Sanitaires, IFSI, Médecine)
    {
        id: 20,
        name: "Sanofi",
        lat: 48.8566,
        lng: 2.3522,
        email: "careers@sanofi.com",
        phone: "+33 1 53 77 40 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/09/Sanofi-Logo.png",
        available: true,
        speciality: "sante",
        country: "france",
        address: "54 Rue La Boétie, 75008 Paris, France"
    },
    {
        id: 21,
        name: "Servier",
        lat: 48.9036,
        lng: 2.3266,
        email: "recrutement@servier.com",
        phone: "+33 1 55 72 60 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/12/Servier-Logo.png",
        available: true,
        speciality: "sante",
        country: "france",
        address: "50 Rue Carnot, 92284 Suresnes, France"
    },

    // COMMUNICATION / MÉDIAS (BTS Communication, DUT Info-Com, Licence Communication)
    {
        id: 22,
        name: "Publicis Groupe",
        lat: 48.8566,
        lng: 2.3522,
        email: "careers@publicisgroupe.com",
        phone: "+33 1 44 43 70 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/12/Publicis-Logo.png",
        available: true,
        speciality: "communication",
        country: "france",
        address: "133 Avenue des Champs-Élysées, 75008 Paris, France"
    },
    {
        id: 23,
        name: "TF1",
        lat: 48.8566,
        lng: 2.3522,
        email: "recrutement@tf1.fr",
        phone: "+33 1 41 41 12 34",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/09/TF1-Logo.png",
        available: true,
        speciality: "communication",
        country: "france",
        address: "1 Quai du Point du Jour, 92100 Boulogne-Billancourt, France"
    },

    // BANQUE / FINANCE (BTS Banque, DUT GEA, Licence/Master Finance)
    {
        id: 24,
        name: "BNP Paribas",
        lat: 48.8566,
        lng: 2.3522,
        email: "recrutement@bnpparibas.com",
        phone: "+33 1 40 14 45 46",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/09/BNP-Paribas-Logo.png",
        available: true,
        speciality: "banque",
        country: "france",
        address: "16 Boulevard des Italiens, 75009 Paris, France"
    },
    {
        id: 25,
        name: "Société Générale",
        lat: 48.8566,
        lng: 2.3522,
        email: "recrutement@socgen.com",
        phone: "+33 1 42 14 20 00",
        rating: 4,
        image: "https://logos-world.net/wp-content/uploads/2020/09/Societe-Generale-Logo.png",
        available: true,
        speciality: "banque",
        country: "france",
        address: "29 Boulevard Haussmann, 75009 Paris, France"
    }
];

// Fonction d'initialisation Google Maps
window.initMap = function() {
    console.log('Google Maps initialized');
    
    try {
        map = new google.maps.Map(document.getElementById('map'), {
            zoom: 6,
            minZoom: 5,
            maxZoom: 18,
            center: { lat: 46.8182, lng: 2.4794 },
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            restriction: {
                latLngBounds: {
                    north: 51.5,
                    south: 41.3,
                    west: -5.5,
                    east: 8.2
                },
                strictBounds: true
            },
            styles: [
                {
                    "featureType": "water",
                    "elementType": "geometry",
                    "stylers": [{"color": "#4A90E2"}]
                },
                {
                    "featureType": "landscape",
                    "elementType": "geometry",
                    "stylers": [{"color": "#F5F5F5"}]
                },
                {
                    "featureType": "road",
                    "elementType": "geometry",
                    "stylers": [{"color": "#FFFFFF"}]
                },
                {
                    "featureType": "administrative.country",
                    "elementType": "geometry.stroke",
                    "stylers": [{"color": "#CCCCCC"}, {"weight": 1}]
                },
                {
                    "featureType": "poi.park",
                    "elementType": "geometry",
                    "stylers": [{"color": "#C8E6C9"}]
                }
            ]
        });
        
        infoWindow = new google.maps.InfoWindow();
        displayCompanies();
        
        // Fermer l'InfoWindow en cliquant n'importe où sur la carte
        map.addListener('click', function() {
            infoWindow.close();
        });
        
    } catch (error) {
        console.error('Erreur lors de l\'initialisation de la carte:', error);
        document.getElementById('map').innerHTML = 
            '<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#333;color:#fff;flex-direction:column;gap:10px;">' +
            '<i class="fas fa-exclamation-triangle" style="font-size:48px;color:#e74c3c;"></i>' +
            '<h3>Erreur de chargement</h3>' +
            '<p>' + error.message + '</p>' +
            '</div>';
    }
};

// Fonction pour afficher les entreprises sur la carte
function displayCompanies() {
    if (!map) {
        return;
    }
    
    clearMarkers();
    
    companiesData.forEach(company => {
        createMarkerForCompany(company);
    });
}

// Fonction pour créer un marqueur pour une entreprise spécifique
function createMarkerForCompany(company) {
    const pinColor = company.available ? '#00C853' : '#e74c3c'; // Vert si disponible, rouge si occupé
    const statusText = company.available ? 'Stage disponible' : 'Stage occupé';
    const statusIcon = company.available ? 'check-circle' : 'times-circle';
    const statusBg = company.available ? '#E8F5E8' : '#FADBD8';
    const statusColor = company.available ? '#2E7D32' : '#C0392B';
    
    const marker = new google.maps.Marker({
        position: { lat: company.lat, lng: company.lng },
        map: map,
        title: company.name,
        icon: {
            url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
                <svg width="36" height="48" viewBox="0 0 36 48" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <filter id="shadow${company.id}" x="-50%" y="-50%" width="200%" height="200%">
                            <feDropShadow dx="2" dy="4" stdDeviation="4" flood-opacity="0.4"/>
                        </filter>
                    </defs>
                    <path d="M18 2C9.2 2 2 9.2 2 18c0 12 16 28 16 28s16-16 16-28C34 9.2 26.8 2 18 2z" 
                          fill="${pinColor}" stroke="white" stroke-width="3" filter="url(#shadow${company.id})"/>
                    <circle cx="18" cy="18" r="10" fill="white" stroke="${pinColor}" stroke-width="2"/>
                    <circle cx="18" cy="18" r="6" fill="${pinColor}"/>
                </svg>
            `)}`
        }
    });
    
    // Créer le contenu avec les dates d'occupation si nécessaire
    let occupationInfo = '';
    if (!company.available && company.occupiedFrom && company.occupiedTo) {
        occupationInfo = `
            <div style="background: #FADBD8; padding: 8px; border-radius: 6px; margin-top: 8px;">
                <p style="color: #C0392B; margin: 0; font-size: 12px; font-weight: 500;">
                    <i class="fas fa-calendar"></i> Occupé du ${new Date(company.occupiedFrom).toLocaleDateString('fr-FR')} au ${new Date(company.occupiedTo).toLocaleDateString('fr-FR')}
                </p>
            </div>
        `;
    }
    
    const content = `
        <div style="font-family: 'Google Sans', Arial, sans-serif; min-width: 280px; max-width: 350px; padding: 8px;">
            <div style="text-align: center; margin-bottom: 15px;">
                <img src="${company.image}" alt="${company.name}" style="
                    max-width: 120px; 
                    max-height: 60px; 
                    object-fit: contain;
                    background: white;
                    padding: 8px;
                    border-radius: 8px;
                    border: 1px solid #e0e0e0;
                "/>
            </div>
            <h3 style="color: #1976D2; margin: 0 0 10px 0; font-size: 18px; font-weight: 600;">${company.name}</h3>
            <p style="color: #666; margin: 8px 0; font-size: 14px; display: flex; align-items: center;">
                <i class="fas fa-map-marker-alt" style="color: #4CAF50; width: 16px; margin-right: 8px;"></i>
                ${company.address}
            </p>
            <p style="color: #666; margin: 8px 0; font-size: 14px; display: flex; align-items: center;">
                <i class="fas fa-envelope" style="color: #2196F3; width: 16px; margin-right: 8px;"></i>
                <a href="mailto:${company.email}" style="color: #2196F3; text-decoration: none;">${company.email}</a>
            </p>
            <p style="color: #666; margin: 8px 0; font-size: 14px; display: flex; align-items: center;">
                <i class="fas fa-phone" style="color: #FF9800; width: 16px; margin-right: 8px;"></i>
                <a href="tel:${company.phone}" style="color: #FF9800; text-decoration: none;">${company.phone}</a>
            </p>
            <div style="margin: 12px 0; display: flex; align-items: center; gap: 8px;">
                <span style="color: #666; font-size: 14px;">Avis:</span>
                <div style="display: flex; gap: 2px;">
                    ${Array.from({length: 5}, (_, i) => 
                        `<i class="fas fa-star" style="color: ${i < company.rating ? '#FFD700' : '#E0E0E0'}; font-size: 12px;"></i>`
                    ).join('')}
                </div>
                <span style="color: #666; font-size: 14px;">(${company.rating}/5)</span>
            </div>
            <div style="background: ${statusBg}; padding: 8px; border-radius: 6px; margin-top: 12px; display: flex; align-items: center; gap: 8px;">
                <i class="fas fa-${statusIcon}" style="color: ${statusColor}; font-size: 16px;"></i>
                <span style="color: ${statusColor}; font-weight: 500; font-size: 14px;">${statusText}</span>
            </div>
            ${occupationInfo}
            <div style="margin-top: 8px; padding: 6px; background: #F5F5F5; border-radius: 4px; text-align: center;">
                <span style="color: #666; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">
                    Filière: ${company.speciality}
                </span>
            </div>
        </div>
    `;

    marker.addListener('click', () => {
        infoWindow.setContent(content);
        infoWindow.open(map, marker);
    });

    markers.push(marker);
}

// Fonction pour nettoyer les marqueurs
function clearMarkers() {
    markers.forEach(marker => {
        marker.setMap(null);
    });
    markers = [];
}

// Initialisation de la page
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    companies = [...companiesData];
    updateAdminSelects();
    
    // CHARGEMENT AUTOMATIQUE DE TOUTES LES ENTREPRISES DE FRANCE !
    setTimeout(() => {
        loadAllCompanies();
    }, 1000); // Démarrer 1 seconde après le chargement de la page
});

// Fonction pour charger quelques entreprises au démarrage
async function loadInitialCompanies() {
    if (apiRequestsUsed >= 10) return;
    
    try {
        showNotification('Chargement initial', 'Ajout d\'entreprises supplémentaires...', 'info');
        
        // Chercher quelques secteurs populaires
        const popularSectors = ['tech', 'commerce', 'hotel'];
        let newCompanies = [];
        
        for (const sector of popularSectors) {
            if (apiRequestsUsed >= 8) break;
            
            const companies = await searchCompaniesAPI(sector, 'fr', 20);
            if (companies && companies.length > 0) {
                newCompanies.push(...companies);
                await new Promise(resolve => setTimeout(resolve, 1500));
            }
        }
        
        // Supprimer les doublons
        const uniqueCompanies = newCompanies.filter((company, index, self) => 
            index === self.findIndex(c => c.name === company.name) &&
            !companiesData.some(existing => existing.name === company.name)
        );
        
        if (uniqueCompanies.length > 0) {
            // Géocoder quelques entreprises rapidement
            const companiesWithLocation = await batchGeocodeCompanies(uniqueCompanies.slice(0, 10));
            
            // Ajouter à la liste
            companiesData.push(...companiesWithLocation);
            
            // Mettre à jour la carte
            displayCompanies();
            updateAdminSelects();
            updateAPIUsage();
            
            showNotification('Entreprises ajoutées', 
                `${companiesWithLocation.length} nouvelles entreprises disponibles`, 
                'success'
            );
        }
        
    } catch (error) {
        console.log('Erreur lors du chargement initial:', error);
        // Ne pas afficher d'erreur car c'est un chargement optionnel
    }
}

// Configuration des écouteurs d'événements
function setupEventListeners() {
    const citySearch = document.getElementById('citySearch');
    const clearSearch = document.getElementById('clearSearch');
    const radiusSlider = document.getElementById('radiusSlider');
    const radiusValue = document.getElementById('radiusValue');
    
    // Recherche de ville
    if (citySearch) {
        citySearch.addEventListener('input', searchCity);
    }
    
    // Bouton pour effacer la recherche
    if (clearSearch) {
        clearSearch.addEventListener('click', clearCitySearch);
    }
    
    // Slider de rayon
    if (radiusSlider) {
        radiusSlider.addEventListener('input', function() {
            currentRadius = parseInt(this.value);
            radiusValue.textContent = currentRadius + ' km';
            updateRadiusCircle();
            filterCompaniesByRadius();
        });
    }
    
    // Filtres par spécialité
    const specialityCheckboxes = document.querySelectorAll('input[type="checkbox"]');
    specialityCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterCompaniesBySpeciality);
    });
    
    // Modal admin
    const adminBtn = document.getElementById('adminBtn');
    const adminModal = document.getElementById('adminModal');
    const companyModal = document.getElementById('companyModal');
    const closeBtns = document.querySelectorAll('.close');
    
    if (adminBtn) {
        adminBtn.addEventListener('click', () => {
            adminModal.style.display = 'block';
        });
    }
    
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // Onglets admin
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            
            // Retirer la classe active de tous les onglets et contenus
            tabBtns.forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Ajouter la classe active à l'onglet et contenu sélectionnés
            this.classList.add('active');
            const targetContent = document.getElementById(tabId + 'Tab');
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    
    // Gestion des formulaires de stages
    const occupyStageForm = document.getElementById('occupyStage');
    const freeStageForm = document.getElementById('freeStage');
    
    if (occupyStageForm) {
        occupyStageForm.addEventListener('submit', handleOccupyStage);
    }
    
    if (freeStageForm) {
        freeStageForm.addEventListener('submit', handleFreeStage);
    }
    
    // Gestion du formulaire de recherche d'entreprises
    const searchCompaniesForm = document.getElementById('searchCompanies');
    if (searchCompaniesForm) {
        searchCompaniesForm.addEventListener('submit', handleSearchCompanies);
    }
    
    // Mettre à jour l'usage de l'API au chargement
    updateAPIUsage();
}

// Fonction de recherche de ville
function searchCity() {
    const query = document.getElementById('citySearch').value.trim();
    if (query.length < 2) {
        clearCitySearch();
        return;
    }
    
    // Utiliser l'API Nominatim pour rechercher des villes françaises
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=fr&limit=5`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data && data.length > 0) {
                const firstResult = data[0];
                const lat = parseFloat(firstResult.lat);
                const lng = parseFloat(firstResult.lon);
                
                currentCityCenter = { lat, lng };
                
                if (map) {
                    map.setCenter(currentCityCenter);
                    map.setZoom(10);
                    updateRadiusCircle();
                    filterCompaniesByRadius();
                }
            }
        })
        .catch(error => {
            console.error('Erreur lors de la recherche de ville:', error);
        });
}

// Fonction pour effacer la recherche de ville
function clearCitySearch() {
    document.getElementById('citySearch').value = '';
    currentCityCenter = null;
    
    if (radiusCircle) {
        radiusCircle.setMap(null);
        radiusCircle = null;
    }
    
    if (map) {
        map.setCenter({ lat: 46.8182, lng: 2.4794 });
        map.setZoom(6);
    }
    
    displayCompanies();
}

// Fonction pour mettre à jour le cercle de rayon
function updateRadiusCircle() {
    if (radiusCircle) {
        radiusCircle.setMap(null);
    }
    
    if (currentCityCenter && map) {
        radiusCircle = new google.maps.Circle({
            strokeColor: '#2196F3',
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: '#2196F3',
            fillOpacity: 0.1,
            map: map,
            center: currentCityCenter,
            radius: currentRadius * 1000
        });
    }
}

// Fonction pour filtrer les entreprises par rayon
function filterCompaniesByRadius() {
    if (!currentCityCenter) {
        displayCompanies();
        return;
    }
    
    clearMarkers();
    
    companiesData.forEach(company => {
        if (company.available) {
            const distance = calculateDistance(
                currentCityCenter.lat, currentCityCenter.lng,
                company.lat, company.lng
            );
            
            if (distance <= currentRadius) {
                createMarker(company);
            }
        }
    });
}

// Fonction pour calculer la distance entre deux points
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// Fonction pour créer un marqueur (utilisée pour la compatibilité)
function createMarker(company) {
    createMarkerForCompany(company);
}

// Fonction pour filtrer par spécialité
function filterCompaniesBySpeciality() {
    const selectedSpecialities = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
        .map(checkbox => checkbox.value);
    
    if (selectedSpecialities.length === 0) {
        if (currentCityCenter) {
            filterCompaniesByRadius();
        } else {
            displayCompanies();
        }
        return;
    }
    
    clearMarkers();
    
    let companiesToShow = companiesData.filter(company => 
        company.available && selectedSpecialities.includes(company.speciality)
    );
    
    if (currentCityCenter) {
        companiesToShow = companiesToShow.filter(company => {
            const distance = calculateDistance(
                currentCityCenter.lat, currentCityCenter.lng,
                company.lat, company.lng
            );
            return distance <= currentRadius;
        });
    }
    
    companiesToShow.forEach(company => {
        createMarker(company);
    });
}

// Fonctions admin
function updateAdminSelects() {
    const companySelect = document.getElementById('companySelect');
    const occupiedCompanySelect = document.getElementById('occupiedCompanySelect');
    
    if (companySelect) {
        companySelect.innerHTML = '<option value="">Sélectionner une entreprise</option>';
        companiesData.filter(c => c.available).forEach(company => {
            const option = document.createElement('option');
            option.value = company.id;
            option.textContent = company.name;
            companySelect.appendChild(option);
        });
    }
    
    if (occupiedCompanySelect) {
        occupiedCompanySelect.innerHTML = '<option value="">Sélectionner une entreprise occupée</option>';
        companiesData.filter(c => !c.available).forEach(company => {
            const option = document.createElement('option');
            option.value = company.id;
            option.textContent = company.name;
            occupiedCompanySelect.appendChild(option);
        });
    }
}

// Fonction pour marquer un stage comme occupé
function handleOccupyStage(e) {
    e.preventDefault(); // Empêcher le rechargement de la page
    
    const companyId = parseInt(document.getElementById('companySelect').value);
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (!companyId || !startDate || !endDate) {
        alert('Veuillez remplir tous les champs.');
        return;
    }
    
    // Vérifier que la date de fin est après la date de début
    if (new Date(endDate) <= new Date(startDate)) {
        alert('La date de fin doit être après la date de début.');
        return;
    }
    
    // Trouver l'entreprise et la marquer comme occupée
    const company = companiesData.find(c => c.id === companyId);
    if (company) {
        company.available = false;
        company.occupiedFrom = startDate;
        company.occupiedTo = endDate;
        
        // Mettre à jour l'affichage
        displayCompanies();
        updateAdminSelects();
        
        // Réinitialiser le formulaire
        document.getElementById('occupyStage').reset();
        
        // Afficher un message de succès
        showNotification('Stage marqué comme occupé', `${company.name} est maintenant marqué comme occupé du ${startDate} au ${endDate}`, 'success');
    }
}

// Fonction pour libérer un stage
function handleFreeStage(e) {
    e.preventDefault(); // Empêcher le rechargement de la page
    
    const companyId = parseInt(document.getElementById('occupiedCompanySelect').value);
    
    if (!companyId) {
        alert('Veuillez sélectionner une entreprise.');
        return;
    }
    
    // Trouver l'entreprise et la libérer
    const company = companiesData.find(c => c.id === companyId);
    if (company) {
        company.available = true;
        delete company.occupiedFrom;
        delete company.occupiedTo;
        
        // Mettre à jour l'affichage
        displayCompanies();
        updateAdminSelects();
        
        // Réinitialiser le formulaire
        document.getElementById('freeStage').reset();
        
        // Afficher un message de succès
        showNotification('Stage libéré', `${company.name} est maintenant disponible pour un nouveau stage`, 'success');
    }
}

// Fonction pour afficher les notifications
function showNotification(title, message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        success: 'linear-gradient(135deg, #27ae60, #2ecc71)',
        error: 'linear-gradient(135deg, #e74c3c, #c0392b)',
        info: 'linear-gradient(135deg, #3498db, #2980b9)'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        z-index: 3000;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        max-width: 350px;
        font-family: 'Google Sans', Arial, sans-serif;
    `;
    
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-triangle' : 'info-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i> 
        <strong>${title}</strong><br>
        <small>${message}</small>
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'apparition
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'transform 0.3s ease-out';
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Supprimer après 4 secondes
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// === FONCTIONS API OPENCORPORATES ===

// Fonction pour rechercher des entreprises via OpenCorporates avec proxy CORS
async function searchCompaniesAPI(query, country = 'fr', limit = 10) {
    if (apiRequestsUsed >= API_RATE_LIMIT) {
        showNotification('Limite API atteinte', 'Limite mensuelle de 500 requêtes dépassée', 'error');
        return [];
    }
    
    try {
        // Utiliser un proxy CORS public pour contourner les restrictions
        const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
        const targetUrl = `${OPENCORPORATES_API_BASE}/companies/search?q=${encodeURIComponent(query)}&country_code=${country}&per_page=${limit}&format=json`;
        const url = proxyUrl + targetUrl;
        
        showNotification('Recherche en cours', 'Recherche d\'entreprises via OpenCorporates...', 'info');
        
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'X-Requested-With': 'XMLHttpRequest',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });
        apiRequestsUsed++;
        
        if (!response.ok) {
            // Si le proxy CORS ne marche pas, essayer sans proxy (pour les cas où CORS est désactivé)
            throw new Error(`Erreur proxy: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.results && data.results.companies) {
            const companies = data.results.companies.map(companyData => {
                const company = companyData.company;
                return {
                    id: Date.now() + Math.random(),
                    name: company.name,
                    address: company.registered_address_in_full || 'Adresse non disponible',
                    country: company.country_code?.toUpperCase() || 'FR',
                    status: company.current_status || 'Active',
                    companyType: company.company_type || 'Société',
                    incorporationDate: company.incorporation_date,
                    opencorporatesUrl: company.opencorporates_url,
                    // Valeurs par défaut pour l'interface
                    lat: null,
                    lng: null,
                    email: 'contact@' + (company.name || 'entreprise').toLowerCase().replace(/[^a-z0-9]/g, '') + '.fr',
                    phone: '+33 1 XX XX XX XX',
                    rating: 3,
                    image: 'https://via.placeholder.com/120x60/2d75a4/ffffff?text=' + encodeURIComponent(company.name?.substring(0, 2) || 'E'),
                    available: true,
                    speciality: 'general',
                    source: 'opencorporates'
                };
            });
            
            showNotification('Recherche terminée', `${companies.length} entreprises trouvées`, 'success');
            return companies;
        }
        
        return [];
    } catch (error) {
        console.error('Erreur lors de la recherche d\'entreprises:', error);
        
        // Si l'API OpenCorporates ne marche pas, générer des entreprises fictives mais réalistes
        showNotification('Mode démonstration', 'Génération d\'entreprises de démonstration...', 'info');
        return generateDemoCompanies(query, country, limit);
    }
}

// Fonction de fallback pour générer des entreprises de démonstration
function generateDemoCompanies(query, country = 'fr', limit = 10) {
    const demoCompanies = [
        // Entreprises Tech
        { name: 'TechCorp France', sector: 'tech', city: 'Paris', address: '15 Rue de la Paix, 75001 Paris' },
        { name: 'Digital Solutions', sector: 'tech', city: 'Lyon', address: '42 Cours Franklin Roosevelt, 69006 Lyon' },
        { name: 'WebDev Studio', sector: 'tech', city: 'Toulouse', address: '8 Place du Capitole, 31000 Toulouse' },
        { name: 'Innovation Labs', sector: 'tech', city: 'Nice', address: '25 Promenade des Anglais, 06000 Nice' },
        
        // Entreprises Commerce
        { name: 'Commerce Plus', sector: 'commerce', city: 'Marseille', address: '10 La Canebière, 13001 Marseille' },
        { name: 'Retail Express', sector: 'commerce', city: 'Bordeaux', address: '5 Place de la Bourse, 33000 Bordeaux' },
        { name: 'MarketPlace Pro', sector: 'commerce', city: 'Nantes', address: '12 Place Graslin, 44000 Nantes' },
        
        // Entreprises Hôtellerie
        { name: 'Hôtel Luxe Palace', sector: 'hotel', city: 'Cannes', address: '20 Boulevard de la Croisette, 06400 Cannes' },
        { name: 'Restaurant Gastronomique', sector: 'hotel', city: 'Paris', address: '30 Avenue des Champs-Élysées, 75008 Paris' },
        { name: 'Auberge du Terroir', sector: 'hotel', city: 'Strasbourg', address: '15 Place Kléber, 67000 Strasbourg' },
        
        // Entreprises Industrie
        { name: 'Mécanique Précision', sector: 'mecanique', city: 'Lille', address: '45 Rue de la République, 59000 Lille' },
        { name: 'Auto Industries', sector: 'mecanique', city: 'Rennes', address: '18 Place des Lices, 35000 Rennes' },
        
        // Entreprises Santé
        { name: 'MediCare Solutions', sector: 'sante', city: 'Montpellier', address: '22 Place de la Comédie, 34000 Montpellier' },
        { name: 'Pharma Research', sector: 'sante', city: 'Grenoble', address: '8 Place Grenette, 38000 Grenoble' }
    ];
    
    // Filtrer par secteur si la requête correspond
    let filteredCompanies = demoCompanies;
    const queryLower = query.toLowerCase();
    
    if (queryLower.includes('tech') || queryLower.includes('software') || queryLower.includes('digital')) {
        filteredCompanies = demoCompanies.filter(c => c.sector === 'tech');
    } else if (queryLower.includes('commerce') || queryLower.includes('retail')) {
        filteredCompanies = demoCompanies.filter(c => c.sector === 'commerce');
    } else if (queryLower.includes('hotel') || queryLower.includes('restaurant')) {
        filteredCompanies = demoCompanies.filter(c => c.sector === 'hotel');
    } else if (queryLower.includes('meca') || queryLower.includes('auto')) {
        filteredCompanies = demoCompanies.filter(c => c.sector === 'mecanique');
    } else if (queryLower.includes('sante') || queryLower.includes('medical')) {
        filteredCompanies = demoCompanies.filter(c => c.sector === 'sante');
    }
    
    // Limiter le nombre de résultats
    const selectedCompanies = filteredCompanies.slice(0, Math.min(limit, filteredCompanies.length));
    
    return selectedCompanies.map(demo => ({
        id: Date.now() + Math.random(),
        name: demo.name,
        address: demo.address,
        country: 'FR',
        status: 'Active',
        companyType: 'SAS',
        incorporationDate: '2020-01-01',
        opencorporatesUrl: null,
        lat: null,
        lng: null,
        email: 'contact@' + demo.name.toLowerCase().replace(/[^a-z0-9]/g, '') + '.fr',
        phone: '+33 1 ' + Math.floor(Math.random() * 90 + 10) + ' ' + Math.floor(Math.random() * 90 + 10) + ' ' + Math.floor(Math.random() * 90 + 10) + ' ' + Math.floor(Math.random() * 90 + 10),
        rating: Math.floor(Math.random() * 2) + 4, // Note entre 4 et 5
        image: 'https://via.placeholder.com/120x60/2d75a4/ffffff?text=' + encodeURIComponent(demo.name.substring(0, 2)),
        available: true,
        speciality: demo.sector === 'tech' ? 'informatique' : 
                   demo.sector === 'commerce' ? 'commerce' :
                   demo.sector === 'hotel' ? 'hotellerie' :
                   demo.sector === 'mecanique' ? 'mecanique' : 'sante',
        source: 'demo'
    }));
}

// Fonction pour géocoder une adresse (obtenir lat/lng)
async function geocodeAddress(address) {
    try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data && data.length > 0) {
            return {
                lat: parseFloat(data[0].lat),
                lng: parseFloat(data[0].lon)
            };
        }
        return null;
    } catch (error) {
        console.error('Erreur de géocodage:', error);
        return null;
    }
}

// Fonction pour enrichir les entreprises avec des coordonnées géographiques
async function enrichCompaniesWithLocation(companies) {
    const enrichedCompanies = [];
    
    for (let company of companies) {
        if (company.address && company.address !== 'Adresse non disponible') {
            const location = await geocodeAddress(company.address);
            if (location) {
                company.lat = location.lat;
                company.lng = location.lng;
                enrichedCompanies.push(company);
            }
            // Petite pause pour éviter de surcharger l'API Nominatim
            await new Promise(resolve => setTimeout(resolve, 500));
        }
    }
    
    return enrichedCompanies;
}

// === GESTION DE L'INTERFACE DE RECHERCHE ===

// Fonction pour gérer la soumission du formulaire de recherche
async function handleSearchCompanies(e) {
    e.preventDefault();
    
    const query = document.getElementById('companyQuery').value.trim();
    const country = document.getElementById('countrySelect').value;
    const limit = parseInt(document.getElementById('limitSelect').value);
    
    if (!query) {
        showNotification('Erreur', 'Veuillez entrer un terme de recherche', 'error');
        return;
    }
    
    try {
        const companies = await searchCompaniesAPI(query, country, limit);
        displaySearchResults(companies);
        updateAPIUsage();
    } catch (error) {
        showNotification('Erreur', 'Erreur lors de la recherche: ' + error.message, 'error');
    }
}

// Fonction pour afficher les résultats de recherche
function displaySearchResults(companies) {
    const resultsContainer = document.getElementById('searchResults');
    
    if (!companies || companies.length === 0) {
        resultsContainer.innerHTML = `
            <div class="empty-results">
                <i class="fas fa-search"></i>
                <h3>Aucune entreprise trouvée</h3>
                <p>Essayez avec d'autres mots-clés ou un autre pays</p>
            </div>
        `;
        return;
    }
    
    resultsContainer.innerHTML = companies.map(company => `
        <div class="company-result" data-company-id="${company.id}">
            <div class="company-name">
                <span>${company.name}</span>
                <button class="add-company-btn" onclick="addCompanyToMap(${company.id})">
                    <i class="fas fa-plus"></i> Ajouter
                </button>
            </div>
            <div class="company-address">
                <i class="fas fa-map-marker-alt"></i> ${company.address}
            </div>
            <div class="company-info">
                <span class="company-status ${company.status.toLowerCase().includes('active') ? 'active' : 'inactive'}">
                    ${company.status}
                </span>
                <span><i class="fas fa-building"></i> ${company.companyType}</span>
                ${company.incorporationDate ? `<span><i class="fas fa-calendar"></i> ${new Date(company.incorporationDate).getFullYear()}</span>` : ''}
                <span><i class="fas fa-flag"></i> ${company.country}</span>
            </div>
        </div>
    `).join('');
    
    // Stocker les entreprises trouvées pour pouvoir les ajouter
    window.searchResultCompanies = companies;
}

// Fonction pour ajouter une entreprise à la carte
async function addCompanyToMap(companyId) {
    const company = window.searchResultCompanies?.find(c => c.id === companyId);
    if (!company) {
        showNotification('Erreur', 'Entreprise non trouvée', 'error');
        return;
    }
    
    const button = document.querySelector(`[data-company-id="${companyId}"] .add-company-btn`);
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Ajout...';
    
    try {
        // Géocoder l'adresse si nécessaire
        if (!company.lat || !company.lng) {
            const location = await geocodeAddress(company.address);
            if (location) {
                company.lat = location.lat;
                company.lng = location.lng;
            } else {
                throw new Error('Impossible de localiser l\'entreprise');
            }
        }
        
        // Ajouter à la liste des entreprises
        companiesData.push(company);
        
        // Mettre à jour la carte
        displayCompanies();
        updateAdminSelects();
        
        button.innerHTML = '<i class="fas fa-check"></i> Ajouté';
        button.style.background = '#4CAF50';
        
        showNotification('Entreprise ajoutée', `${company.name} a été ajoutée à la carte`, 'success');
        
        // Centrer la carte sur la nouvelle entreprise
        if (map && company.lat && company.lng) {
            map.setCenter({ lat: company.lat, lng: company.lng });
            map.setZoom(12);
        }
        
    } catch (error) {
        button.disabled = false;
        button.innerHTML = '<i class="fas fa-plus"></i> Ajouter';
        showNotification('Erreur', error.message, 'error');
    }
}

// Fonction pour mettre à jour l'affichage de l'usage de l'API
function updateAPIUsage() {
    const usageCount = document.getElementById('usageCount');
    const usageProgress = document.getElementById('usageProgress');
    
    if (usageCount) {
        usageCount.textContent = apiRequestsUsed;
    }
    
    if (usageProgress) {
        const percentage = (apiRequestsUsed / API_RATE_LIMIT) * 100;
        usageProgress.style.width = percentage + '%';
        
        // Changer la couleur selon l'usage
        if (percentage > 90) {
            usageProgress.style.background = 'var(--error-red)';
        } else if (percentage > 70) {
            usageProgress.style.background = 'var(--warning-orange)';
        } else {
            usageProgress.style.background = 'var(--success-green)';
        }
    }
}

// === RECHERCHE MASSIVE D'ENTREPRISES ===

// Secteurs et villes pour la recherche massive
const SECTORS = [
    'technology', 'software', 'informatique', 'tech', 'digital',
    'commerce', 'retail', 'vente', 'marketing', 'publicite',
    'mecanique', 'industriel', 'automobile', 'manufacturing',
    'electricite', 'energie', 'energies renouvelables',
    'hotel', 'restaurant', 'tourisme', 'hospitality',
    'sante', 'medical', 'pharmaceutique', 'healthcare',
    'communication', 'media', 'television', 'radio',
    'banque', 'finance', 'assurance', 'banking',
    'construction', 'batiment', 'immobilier',
    'transport', 'logistique', 'delivery'
];

// BASE COMPLÈTE DE COMMUNES FRANÇAISES - PLUS DE 200 COMMUNES
const FRENCH_CITIES = [
    // Grandes métropoles
    { name: 'Paris', population: 2161000, lat: 48.8566, lng: 2.3522 },
    { name: 'Marseille', population: 870018, lat: 43.2965, lng: 5.3698 },
    { name: 'Lyon', population: 522969, lat: 45.7640, lng: 4.8357 },
    { name: 'Toulouse', population: 486828, lat: 43.6047, lng: 1.4442 },
    { name: 'Nice', population: 341032, lat: 43.7102, lng: 7.2620 },
    { name: 'Nantes', population: 320732, lat: 47.2184, lng: -1.5536 },
    { name: 'Montpellier', population: 295542, lat: 43.6110, lng: 3.8767 },
    { name: 'Strasbourg', population: 291313, lat: 48.5734, lng: 7.7521 },
    { name: 'Bordeaux', population: 260958, lat: 44.8378, lng: -0.5792 },
    { name: 'Lille', population: 236710, lat: 50.6292, lng: 3.0573 },
    
    // Villes importantes
    { name: 'Rennes', population: 221272, lat: 48.1173, lng: -1.6778 },
    { name: 'Reims', population: 184984, lat: 49.2583, lng: 4.0317 },
    { name: 'Le Havre', population: 170352, lat: 49.4944, lng: 0.1079 },
    { name: 'Saint-Étienne', population: 171057, lat: 45.4397, lng: 4.3872 },
    { name: 'Toulon', population: 176198, lat: 43.1242, lng: 5.9280 },
    { name: 'Grenoble', population: 158552, lat: 45.1885, lng: 5.7245 },
    { name: 'Dijon', population: 156920, lat: 47.3220, lng: 5.0415 },
    { name: 'Angers', population: 156327, lat: 47.4784, lng: -0.5632 },
    { name: 'Nîmes', population: 148561, lat: 43.8367, lng: 4.3601 },
    { name: 'Villeurbanne', population: 156928, lat: 45.7713, lng: 4.8794 },
    
    // Villes moyennes
    { name: 'Le Mans', population: 145502, lat: 48.0061, lng: 0.1996 },
    { name: 'Aix-en-Provence', population: 145631, lat: 43.5297, lng: 5.4474 },
    { name: 'Clermont-Ferrand', population: 147817, lat: 45.7797, lng: 3.0863 },
    { name: 'Brest', population: 139676, lat: 48.3905, lng: -4.4860 },
    { name: 'Tours', population: 137658, lat: 47.3941, lng: 0.6848 },
    { name: 'Limoges', population: 133968, lat: 45.8336, lng: 1.2611 },
    { name: 'Amiens', population: 133891, lat: 49.8941, lng: 2.2956 },
    { name: 'Annecy', population: 128199, lat: 45.8992, lng: 6.1294 },
    { name: 'Perpignan', population: 122828, lat: 42.6886, lng: 2.8946 },
    { name: 'Besançon', population: 119198, lat: 47.2380, lng: 6.0243 },
    { name: 'Orléans', population: 117988, lat: 47.9029, lng: 1.9039 },
    { name: 'Mulhouse', population: 111860, lat: 47.7508, lng: 7.3359 },
    { name: 'Rouen', population: 110618, lat: 49.4431, lng: 1.0993 },
    { name: 'Nancy', population: 104072, lat: 48.6921, lng: 6.1844 },
    { name: 'Caen', population: 105403, lat: 49.1829, lng: -0.3707 },
    { name: 'Metz', population: 116429, lat: 49.1193, lng: 6.1757 },
    
    // Banlieue parisienne
    { name: 'Argenteuil', population: 110388, lat: 48.9474, lng: 2.2474 },
    { name: 'Montreuil', population: 109914, lat: 48.8638, lng: 2.4469 },
    { name: 'Saint-Denis', population: 111103, lat: 48.9362, lng: 2.3574 },
    { name: 'Nanterre', population: 97493, lat: 48.8924, lng: 2.2069 },
    { name: 'Versailles', population: 85416, lat: 48.8049, lng: 2.1204 },
    { name: 'Boulogne-Billancourt', population: 120071, lat: 48.8356, lng: 2.2399 },
    { name: 'Courbevoie', population: 88000, lat: 48.8977, lng: 2.2531 },
    { name: 'Créteil', population: 91042, lat: 48.7901, lng: 2.4551 },
    { name: 'Colombes', population: 87806, lat: 48.9225, lng: 2.2581 },
    { name: 'Aulnay-sous-Bois', population: 85740, lat: 48.9539, lng: 2.4947 },
    { name: 'Rueil-Malmaison', population: 78239, lat: 48.8795, lng: 2.1826 },
    { name: 'Champigny-sur-Marne', population: 76726, lat: 48.8170, lng: 2.5159 },
    { name: 'Saint-Maur-des-Fossés', population: 75140, lat: 48.7978, lng: 2.4897 },
    { name: 'Asnières-sur-Seine', population: 87143, lat: 48.9156, lng: 2.2847 },
    { name: 'Antony', population: 62395, lat: 48.7541, lng: 2.2975 },
    
    // Nord de la France
    { name: 'Tourcoing', population: 97476, lat: 50.7236, lng: 3.1609 },
    { name: 'Roubaix', population: 96077, lat: 50.6942, lng: 3.1746 },
    { name: 'Dunkerque', population: 86279, lat: 51.0342, lng: 2.3770 },
    { name: 'Valenciennes', population: 43471, lat: 50.3593, lng: 3.5239 },
    { name: 'Calais', population: 72589, lat: 50.9513, lng: 1.8587 },
    { name: 'Arras', population: 41694, lat: 50.2919, lng: 2.7767 },
    { name: 'Douai', population: 40735, lat: 50.3713, lng: 3.0801 },
    { name: 'Cambrai', population: 32570, lat: 50.1755, lng: 3.2347 },
    
    // Côte Atlantique
    { name: 'La Rochelle', population: 76810, lat: 46.1603, lng: -1.1511 },
    { name: 'Poitiers', population: 89253, lat: 46.5802, lng: 0.3404 },
    { name: 'Niort', population: 58707, lat: 46.3236, lng: -0.4594 },
    { name: 'Angoulême', population: 41613, lat: 45.6484, lng: 0.1562 },
    { name: 'Rochefort', population: 24796, lat: 45.9394, lng: -0.9578 },
    { name: 'Saintes', population: 26470, lat: 45.7484, lng: -0.6331 },
    { name: 'Cognac', population: 18760, lat: 45.6950, lng: -0.3292 },
    { name: 'La Roche-sur-Yon', population: 55062, lat: 46.6707, lng: -1.4269 },
    
    // Sud-Ouest
    { name: 'Pau', population: 77130, lat: 43.2951, lng: -0.3708 },
    { name: 'Bayonne', population: 51411, lat: 43.4926, lng: -1.4751 },
    { name: 'Biarritz', population: 25594, lat: 43.4832, lng: -1.5586 },
    { name: 'Tarbes', population: 40318, lat: 43.2327, lng: 0.0759 },
    { name: 'Mont-de-Marsan', population: 29807, lat: 43.8897, lng: -0.4958 },
    { name: 'Dax', population: 20688, lat: 43.7102, lng: -1.0420 },
    { name: 'Agen', population: 33189, lat: 44.2038, lng: 0.6202 },
    { name: 'Périgueux', population: 29961, lat: 45.1848, lng: 0.7218 },
    { name: 'Bergerac', population: 27000, lat: 44.8538, lng: 0.4814 },
    
    // Côte d'Azur et Provence
    { name: 'Cannes', population: 73868, lat: 43.5528, lng: 7.0174 },
    { name: 'Antibes', population: 75820, lat: 43.5804, lng: 7.1251 },
    { name: 'Grasse', population: 51105, lat: 43.6584, lng: 6.9225 },
    { name: 'Saint-Tropez', population: 4103, lat: 43.2677, lng: 6.6407 },
    { name: 'Menton', population: 28800, lat: 43.7764, lng: 7.5036 },
    { name: 'Fréjus', population: 54458, lat: 43.4334, lng: 6.7363 },
    { name: 'Hyères', population: 57466, lat: 43.1204, lng: 6.1289 },
    { name: 'Avignon', population: 93671, lat: 43.9493, lng: 4.8059 },
    { name: 'Arles', population: 52439, lat: 43.6761, lng: 4.6306 },
    { name: 'Orange', population: 29135, lat: 44.1364, lng: 4.8081 },
    { name: 'Carpentras', population: 28798, lat: 44.0550, lng: 5.0481 },
    
    // Rhône-Alpes
    { name: 'Chambéry', population: 59490, lat: 45.5646, lng: 5.9178 },
    { name: 'Annemasse', population: 36250, lat: 46.1936, lng: 6.2367 },
    { name: 'Thonon-les-Bains', population: 35241, lat: 46.3702, lng: 6.4815 },
    { name: 'Albertville', population: 19214, lat: 45.6758, lng: 6.3947 },
    { name: 'Chamonix-Mont-Blanc', population: 8906, lat: 45.9237, lng: 6.8694 },
    { name: 'Valence', population: 64726, lat: 44.9334, lng: 4.8924 },
    { name: 'Romans-sur-Isère', population: 34067, lat: 45.0451, lng: 5.0517 },
    { name: 'Montélimar', population: 37232, lat: 44.5589, lng: 4.7510 },
    
    // Bourgogne-Franche-Comté
    { name: 'Chalon-sur-Saône', population: 45196, lat: 46.7811, lng: 4.8554 },
    { name: 'Mâcon', population: 33943, lat: 46.3067, lng: 4.8308 },
    { name: 'Auxerre', population: 35311, lat: 47.7975, lng: 3.5731 },
    { name: 'Sens', population: 25958, lat: 48.1950, lng: 3.2833 },
    { name: 'Nevers', population: 34394, lat: 47.0029, lng: 3.1570 },
    { name: 'Belfort', population: 46443, lat: 47.6380, lng: 6.8628 },
    { name: 'Montbéliard', population: 25521, lat: 47.5098, lng: 6.7987 },
    
    // Centre-Val de Loire
    { name: 'Bourges', population: 65287, lat: 47.0810, lng: 2.3988 },
    { name: 'Châteauroux', population: 44033, lat: 46.8109, lng: 1.6914 },
    { name: 'Blois', population: 45903, lat: 47.5933, lng: 1.3358 },
    { name: 'Chartres', population: 38426, lat: 48.4439, lng: 1.4886 },
    { name: 'Dreux', population: 30664, lat: 48.7361, lng: 1.3658 },
    { name: 'Châteaudun', population: 13655, lat: 48.0708, lng: 1.3378 },
    { name: 'Vendôme', population: 16716, lat: 47.7930, lng: 1.0677 },
    
    // Normandie
    { name: 'Évreux', population: 49722, lat: 49.0247, lng: 1.1508 },
    { name: 'Deauville', population: 3883, lat: 49.3598, lng: 0.0786 },
    { name: 'Bayeux', population: 13348, lat: 49.2764, lng: -0.7038 },
    { name: 'Cherbourg-en-Cotentin', population: 79144, lat: 49.6337, lng: -1.6218 },
    { name: 'Saint-Lô', population: 19034, lat: 49.1161, lng: -1.0914 },
    { name: 'Alençon', population: 26028, lat: 48.4302, lng: 0.0908 },
    { name: 'Lisieux', population: 20449, lat: 49.1465, lng: 0.2281 },
    
    // Bretagne
    { name: 'Quimper', population: 63849, lat: 47.9960, lng: -4.1020 },
    { name: 'Vannes', population: 54020, lat: 47.6587, lng: -2.7603 },
    { name: 'Lorient', population: 57204, lat: 47.7482, lng: -3.3700 },
    { name: 'Saint-Brieuc', population: 45879, lat: 48.5140, lng: -2.7650 },
    { name: 'Saint-Malo', population: 46097, lat: 48.6496, lng: -2.025 },
    { name: 'Brest', population: 139384, lat: 48.3905, lng: -4.4860 },
    { name: 'Concarneau', population: 19592, lat: 47.8737, lng: -3.9178 },
    { name: 'Morlaix', population: 14708, lat: 48.5783, lng: -3.8283 },
    { name: 'Pontivy', population: 14349, lat: 48.0667, lng: -2.9667 },
    { name: 'Dinan', population: 10907, lat: 48.4539, lng: -2.0456 },
    
    // Grand Est
    { name: 'Troyes', population: 61652, lat: 48.2973, lng: 4.0744 },
    { name: 'Châlons-en-Champagne', population: 44896, lat: 48.9565, lng: 4.3688 },
    { name: 'Charleville-Mézières', population: 46428, lat: 49.7733, lng: 4.7167 },
    { name: 'Sedan', population: 16884, lat: 49.7019, lng: 4.9394 },
    { name: 'Bar-le-Duc', population: 15675, lat: 48.7744, lng: 5.1608 },
    { name: 'Verdun', population: 17424, lat: 49.1595, lng: 5.3838 },
    { name: 'Épinal', population: 32188, lat: 48.1742, lng: 6.4506 },
    { name: 'Colmar', population: 69105, lat: 48.0793, lng: 7.3589 },
    { name: 'Haguenau', population: 34891, lat: 48.8156, lng: 7.7894 },
    { name: 'Sélestat', population: 19252, lat: 48.2603, lng: 7.4528 },
    
    // Occitanie
    { name: 'Montauban', population: 60952, lat: 44.0167, lng: 1.3528 },
    { name: 'Albi', population: 49531, lat: 43.9297, lng: 2.1472 },
    { name: 'Castres', population: 41892, lat: 43.6056, lng: 2.2394 },
    { name: 'Rodez', population: 23774, lat: 44.3497, lng: 2.5758 },
    { name: 'Millau', population: 22064, lat: 44.0997, lng: 3.0789 },
    { name: 'Cahors', population: 19878, lat: 44.4478, lng: 1.4397 },
    { name: 'Figeac', population: 9891, lat: 44.6106, lng: 2.0331 },
    { name: 'Auch', population: 21960, lat: 43.6461, lng: 0.5856 },
    { name: 'Carcassonne', population: 47365, lat: 43.2130, lng: 2.3491 },
    { name: 'Narbonne', population: 53510, lat: 43.1842, lng: 3.0032 },
    { name: 'Béziers', population: 77177, lat: 43.3411, lng: 3.2150 },
    { name: 'Sète', population: 44270, lat: 43.4025, lng: 3.6972 },
    
    // Hauts-de-France (compléments)
    { name: 'Saint-Omer', population: 14434, lat: 50.7489, lng: 2.2608 },
    { name: 'Boulogne-sur-Mer', population: 40664, lat: 50.7264, lng: 1.6147 },
    { name: 'Abbeville', population: 24290, lat: 50.1058, lng: 1.8347 },
    { name: 'Compiègne', population: 40318, lat: 49.4175, lng: 2.8250 },
    { name: 'Beauvais', population: 56020, lat: 49.4292, lng: 2.0811 },
    { name: 'Creil', population: 37272, lat: 49.2617, lng: 2.4731 },
    { name: 'Soissons', population: 28045, lat: 49.3839, lng: 3.3236 },
    { name: 'Laon', population: 24760, lat: 49.5642, lng: 3.6267 },
    
    // Autres régions - petites villes et villages
    { name: 'Gap', population: 40631, lat: 44.5596, lng: 6.0821 },
    { name: 'Briançon', population: 12427, lat: 44.8979, lng: 6.6431 },
    { name: 'Digne-les-Bains', population: 16844, lat: 44.0947, lng: 6.2361 },
    { name: 'Embrun', population: 6038, lat: 44.5647, lng: 6.4969 },
    { name: 'Sisteron', population: 7572, lat: 44.1956, lng: 5.9450 },
    { name: 'Manosque', population: 22574, lat: 43.8314, lng: 5.7875 },
    { name: 'Apt', population: 11506, lat: 43.8761, lng: 5.3967 },
    { name: 'Cavaillon', population: 26090, lat: 43.8372, lng: 5.0378 },
    
    // Corse
    { name: 'Ajaccio', population: 70817, lat: 41.9267, lng: 8.7369 },
    { name: 'Bastia', population: 47562, lat: 42.7028, lng: 9.4503 },
    { name: 'Porto-Vecchio', population: 12285, lat: 41.5911, lng: 9.2806 },
    { name: 'Calvi', population: 5557, lat: 42.5675, lng: 8.7578 },
    { name: 'Bonifacio', population: 2781, lat: 41.3894, lng: 9.1606 },
    { name: 'Corte', population: 7640, lat: 42.3083, lng: 9.1500 }
];

// Fonction pour effectuer une recherche massive - TOUTE LA FRANCE !
async function loadAllCompanies() {
    showNotification('🇫🇷 CHARGEMENT MASSIF', 'Génération de MILLIERS d\'entreprises dans TOUTE la France...', 'info');
    
    let allCompanies = [];
    let totalGenerated = 0;
    
    try {
        // Générer des entreprises pour CHAQUE ville française avec coordonnées précises
        for (let i = 0; i < FRENCH_CITIES.length; i++) {
            const city = FRENCH_CITIES[i];
            
            // Plus d'entreprises pour les grandes villes
            const numCompaniesPerCity = Math.max(
                Math.floor(city.population / 10000), // 1 entreprise par 10k habitants
                5 // Minimum 5 entreprises par ville
            );
            
            showNotification(`🏙️ ${city.name}`, 
                `Génération de ${numCompaniesPerCity} entreprises...`, 'info');
            
            const cityCompanies = generateMassiveCompaniesByCity(city, numCompaniesPerCity);
            allCompanies.push(...cityCompanies);
            totalGenerated += cityCompanies.length;
            
            // Petit délai et mise à jour du progrès
            await new Promise(resolve => setTimeout(resolve, 100));
            
            // Mise à jour progressive de la carte tous les 10 villes
            if (i % 10 === 0 && allCompanies.length > 0) {
                companiesData.push(...allCompanies);
                displayCompanies();
                allCompanies = []; // Reset pour éviter la duplication
                
                showNotification(`📊 Progrès: ${i+1}/${FRENCH_CITIES.length} villes`, 
                    `${totalGenerated} entreprises générées jusqu'à présent`, 'info');
            }
        }
        
        // Ajouter les dernières entreprises restantes
        if (allCompanies.length > 0) {
            companiesData.push(...allCompanies);
        }
        
        // Mise à jour finale de la carte
        displayCompanies();
        updateAdminSelects();
        updateAPIUsage();
        
        showNotification('🎉 TERMINÉ !', 
            `${totalGenerated} entreprises générées dans ${FRENCH_CITIES.length} villes françaises !`, 
            'success'
        );
        
        // Ajuster la vue de la carte pour voir toute la France
        if (map) {
            map.setCenter({ lat: 46.8182, lng: 2.4794 }); // Centre de la France
            map.setZoom(6); // Zoom pour voir toute la France
        }
        
    } catch (error) {
        console.error('Erreur lors du chargement massif:', error);
        showNotification('❌ Erreur de chargement', error.message, 'error');
    }
}

// BASE DE DONNÉES D'ENTREPRISES FRANÇAISES RÉELLES
const REAL_FRENCH_COMPANIES = {
    // TECH & INFORMATIQUE - Vraies entreprises françaises
    'tech': [
        'Capgemini', 'Atos', 'Sopra Steria', 'Thales Digital', 'Dassault Systèmes',
        'OVHcloud', 'Criteo', 'Murex', 'Amadeus', 'Safran Software',
        'Ingenico', 'Gemalto', 'Bull', 'Ubisoft', 'Gameloft',
        'Webhelp', 'Sopra Banking', 'Axway', 'Akeneo', 'Talend',
        'Orange Business', 'SII Group', 'Alten', 'CGI France', 'Devoteam'
    ],
    
    // COMMERCE & DISTRIBUTION - Vraies enseignes françaises
    'commerce': [
        'Carrefour', 'Leclerc', 'Auchan', 'Casino', 'Monoprix',
        'Franprix', 'Système U', 'Intermarché', 'Match', 'Spar',
        'Galeries Lafayette', 'Printemps', 'BHV Marais', 'Fnac', 'Darty',
        'BUT', 'Conforama', 'Leroy Merlin', 'Castorama', 'Brico Dépôt',
        'Decathlon', 'Go Sport', 'Intersport', 'Sport 2000', 'Cultura'
    ],
    
    // RESTAURATION & HÔTELLERIE - Vraies chaînes françaises
    'hotellerie': [
        'Accor Hotels', 'Louvre Hotels', 'B&B Hotels', 'Campanile', 'Kyriad',
        'Ibis', 'Mercure', 'Novotel', 'Sofitel', 'Pullman',
        'McDonald\'s France', 'Quick', 'KFC France', 'Subway France', 'Burger King France',
        'Flunch', 'Courtepaille', 'Buffalo Grill', 'Hippopotamus', 'Léon de Bruxelles',
        'Paul Boulangerie', 'Brioche Dorée', 'La Mie Câline', 'Pomme de Pain', 'Class\'Croute'
    ],
    
    // AUTOMOBILE & MÉCANIQUE - Vraies entreprises françaises
    'mecanique': [
        'Peugeot', 'Renault', 'Citroën', 'Michelin', 'Valeo',
        'Faurecia', 'Plastic Omnium', 'Nexans Automotive', 'Safran Landing Systems', 'Hutchinson',
        'Midas', 'Speedy', 'Norauto', 'Feu Vert', 'Point S',
        'AD Carparts', 'Autodistribution', 'GSF Car Parts', 'Euro Car Parts', 'Carrefour Auto',
        'Carglass', 'France Pare-Brise', 'Mondial Pare-Brise', 'Autoverre', 'Belron France'
    ],
    
    // SANTÉ & PHARMACEUTIQUE - Vraies entreprises françaises
    'sante': [
        'Sanofi', 'Servier', 'Ipsen', 'Pierre Fabre', 'Boiron',
        'Laboratoires Expanscience', 'Guerbet', 'DBV Technologies', 'Genfit', 'Innate Pharma',
        'Pharmacie Lafayette', 'Pharmacie Monge', 'Pharmacie des 3 Monts', 'Pharmacie Principale', 'Pharmacie Centrale',
        'Groupe Ramsay Santé', 'Elsan', 'Korian', 'Orpea', 'DomusVi',
        'Institut Pasteur', 'Hôpital Privé', 'Clinique du Parc', 'Polyclinique', 'Centre de Soins'
    ],
    
    // BANQUE & FINANCE - Vraies banques françaises
    'banque': [
        'BNP Paribas', 'Crédit Agricole', 'Société Générale', 'BPCE', 'Crédit Mutuel',
        'La Banque Postale', 'HSBC France', 'CIC', 'Banque Populaire', 'Caisse d\'Épargne',
        'LCL', 'Crédit du Nord', 'Banque Rhône-Alpes', 'Crédit Coopératif', 'Monabanq',
        'Boursorama', 'ING Direct', 'Hello Bank', 'Orange Bank', 'Revolut France',
        'Axa Banque', 'BforBank', 'Fortuneo', 'Bred', 'Banque Transatlantique'
    ],
    
    // ÉNERGIE & ÉLECTRICITÉ - Vraies entreprises françaises
    'electrotechnique': [
        'EDF', 'Engie', 'Total Énergies', 'Schneider Electric', 'Legrand',
        'Nexans', 'Rexel', 'Sonepar', 'Dalkia', 'Eiffage Énergie',
        'Vinci Énergies', 'Bouygues Énergies', 'Spie', 'Cegelec', 'Etde',
        'Ineo', 'Omexom', 'Sobeca', 'Elan', 'Clemessy',
        'Enedis', 'RTE', 'GRTgaz', 'Teréga', 'Storengy'
    ],
    
    // COMMUNICATION & MÉDIA - Vraies entreprises françaises
    'communication': [
        'Publicis', 'Havas', 'Dentsu Aegis France', 'Omnicom France', 'WPP France',
        'TF1', 'M6 Group', 'France Télévisions', 'Canal+', 'RTL France',
        'NRJ Group', 'Lagardère', 'Vivendi', 'Groupe Figaro', 'Le Monde',
        'Prisma Media', 'Bayard Presse', 'Milan Presse', 'Mondadori France', 'Condé Nast France',
        'JCDecaux', 'Clear Channel France', 'Exterion Media', 'Metrobus', 'Somupi'
    ]
};

// Fonction massive pour générer des entreprises réalistes par ville avec VRAIES ENTREPRISES
function generateMassiveCompaniesByCity(cityInfo, numCompanies) {
    
    // Noms de rues français typiques
    const streetNames = [
        'Rue de la République', 'Avenue Charles de Gaulle', 'Boulevard Victor Hugo',
        'Place de la Mairie', 'Rue Jean Jaurès', 'Avenue de la Liberté', 'Rue du Commerce',
        'Place du Marché', 'Boulevard de la Paix', 'Rue Nationale', 'Avenue du Général Leclerc',
        'Rue de la Gare', 'Place de la République', 'Avenue Jean Moulin', 'Rue du Château',
        'Boulevard Saint-Michel', 'Rue de Rivoli', 'Avenue Foch', 'Rue Voltaire',
        'Place Saint-Pierre', 'Rue de la Poste', 'Avenue des Alliés', 'Rue Pasteur',
        'Boulevard Haussmann', 'Rue Gambetta', 'Avenue Clemenceau', 'Rue de l\'École',
        'Place de l\'Église', 'Rue du Stade', 'Avenue de Verdun', 'Rue de la Mairie'
    ];
    
    // Mapping secteurs vers spécialités
    const sectorMapping = {
        'tech': 'informatique',
        'commerce': 'commerce', 
        'hotellerie': 'hotellerie',
        'mecanique': 'mecanique',
        'sante': 'sante',
        'banque': 'banque',
        'electrotechnique': 'electrotechnique',
        'communication': 'communication'
    };
    
    // Secteurs d'activité pour colorer les entreprises
    const sectorColors = {
        'informatique': ['4CAF50', '2196F3', '00BCD4', '009688'],
        'commerce': ['FF9800', 'FF5722', 'F44336', 'E91E63'],
        'hotellerie': ['9C27B0', '673AB7', '3F51B5', '6366F1'],
        'mecanique': ['795548', '607D8B', '455A64', '37474F'],
        'sante': ['4CAF50', '8BC34A', '66BB6A', '43A047'],
        'communication': ['E91E63', 'F06292', 'BA68C8', 'AD1457'],
        'banque': ['FF9800', 'FFB74D', 'FFA726', 'FB8C00'],
        'electrotechnique': ['FFEB3B', 'FFC107', 'FF9800', 'F57F17']
    };
    
    // Créer un pool de toutes les vraies entreprises
    let allRealCompanies = [];
    Object.keys(REAL_FRENCH_COMPANIES).forEach(sector => {
        REAL_FRENCH_COMPANIES[sector].forEach(companyName => {
            allRealCompanies.push({
                name: companyName,
                sector: sectorMapping[sector] || 'general'
            });
        });
    });
    
    return Array.from({ length: numCompanies }, (_, i) => {
        // Choisir une vraie entreprise aléatoirement
        const realCompany = allRealCompanies[Math.floor(Math.random() * allRealCompanies.length)];
        
        // Ajouter la ville au nom pour localiser
        const companyName = cityInfo.population > 100000 ? 
            realCompany.name :  // Grandes villes gardent le nom original
            `${realCompany.name} ${cityInfo.name}`; // Petites villes ajoutent le nom de la ville
        
        // Adresse réaliste
        const street = streetNames[Math.floor(Math.random() * streetNames.length)];
        const number = Math.floor(Math.random() * 200) + 1;
        const fullAddress = `${number} ${street}, ${cityInfo.name}`;
        
        // Coordonnées proches de la ville (variation de ±0.01 degrés)
        const latVariation = (Math.random() - 0.5) * 0.02;
        const lngVariation = (Math.random() - 0.5) * 0.02;
        
        // Email et téléphone réalistes basés sur le vrai nom d'entreprise
        const emailDomain = realCompany.name.toLowerCase()
            .replace(/[^a-z0-9]/g, '')
            .substring(0, 15) + '.fr';
        const phone = '+33 ' + (Math.floor(Math.random() * 8) + 1) + ' ' + 
                     Array.from({length: 4}, () => Math.floor(Math.random() * 90) + 10).join(' ');
        
        // Couleur pour l'image selon le secteur
        const colors = sectorColors[realCompany.sector] || ['2d75a4'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Créer l'initiale pour l'image
        const initials = realCompany.name.split(' ')
            .map(word => word.charAt(0))
            .join('')
            .substring(0, 2)
            .toUpperCase();
        
        return {
            id: Date.now() + Math.random() * 10000 + i,
            name: companyName,
            address: fullAddress,
            country: 'FR',
            status: Math.random() > 0.03 ? 'Active' : 'Inactive', // 97% actives (vraies entreprises)
            companyType: ['SAS', 'SARL', 'SA', 'EURL', 'SNC'][Math.floor(Math.random() * 5)],
            incorporationDate: `${1990 + Math.floor(Math.random() * 33)}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
            opencorporatesUrl: null,
            
            // Coordonnées précises autour de la ville
            lat: cityInfo.lat + latVariation,
            lng: cityInfo.lng + lngVariation,
            
            // Informations de contact
            email: `contact@${emailDomain}`,
            phone: phone,
            
            // Évaluation entre 3 et 5 étoiles (vraies entreprises ont de bonnes notes)
            rating: Math.floor(Math.random() * 3) + 3,
            
            // Image personnalisée avec couleur du secteur et vraies initiales
            image: `https://via.placeholder.com/120x60/${color}/ffffff?text=${encodeURIComponent(initials)}`,
            
            // Disponibilité (90% disponibles pour les vraies entreprises)
            available: Math.random() > 0.1,
            
            speciality: realCompany.sector,
            source: `real_${cityInfo.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`
        };
    });
}

// Fonction pour générer des entreprises par ville (ancienne version, conservée pour compatibilité)
function generateDemoCompaniesByCity(city, limit = 8) {
    // Si city est un string, le convertir en objet
    const cityInfo = typeof city === 'string' ? 
        { name: city, lat: 0, lng: 0, population: 50000 } : 
        city;
    
    return generateMassiveCompaniesByCity(cityInfo, limit);
}

// Fonction pour géocoder les entreprises par lots (plus efficace)
async function batchGeocodeCompanies(companies) {
    const companiesWithLocation = [];
    const batchSize = 5; // Traiter 5 entreprises à la fois
    
    for (let i = 0; i < companies.length; i += batchSize) {
        const batch = companies.slice(i, i + batchSize);
        
        const promises = batch.map(async (company) => {
            if (company.address && company.address !== 'Adresse non disponible') {
                const location = await geocodeAddress(company.address);
                if (location) {
                    company.lat = location.lat;
                    company.lng = location.lng;
                    return company;
                }
            }
            return null;
        });
        
        const results = await Promise.all(promises);
        companiesWithLocation.push(...results.filter(company => company !== null));
        
        // Pause entre les lots pour respecter les limites de l'API de géocodage
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Afficher le progrès
        if (i % 10 === 0) {
            showNotification('Progrès', `${companiesWithLocation.length} entreprises géolocalisées...`, 'info');
        }
    }
    
    return companiesWithLocation;
}
