# StageMap - Plateforme de recherche de stages internationaux

## 📋 Description

StageMap est une application web interactive permettant de trouver des lieux de stage partout dans le monde. Le site offre une interface intuitive avec une carte 2D, un système de pins colorés, des popups 3D et un panel d'administration.

## ✨ Fonctionnalités

### 🗺️ Carte interactive
- Carte 2D avec contours des pays
- Système de pins : **vert** pour disponible, **rouge** pour occupé
- Recherche par ville avec rayon configurable
- Mini Google Maps intégrée

### 🏢 Informations d'entreprise
- Popup 3D animé (bâtiment rotatif)
- Détails : image, email, téléphone, avis (système 5 étoiles)
- Statut de disponibilité en temps réel

### 📚 Filtres par filières
Catégories par pays :
- **France** : Général, SIO, MELEC, MVA, Commerce
- **Allemagne** : Mécanique, Informatique, Industrie  
- **Espagne** : Tourisme, Hôtellerie, Commerce

### 👨‍💼 Panel administrateur
- Connexion sécurisée (email professionnel requis)
- Marquer les stages comme occupés (avec dates)
- Libérer les stages terminés
- Gestion en temps réel

## 🚀 Installation et utilisation

### Prérequis
- Python 3.x installé
- Navigateur web moderne

### Démarrage rapide
1. Ouvrez un terminal dans le dossier du projet
2. Exécutez le serveur :
   ```bash
   python server.py
   ```
3. Le site s'ouvrira automatiquement sur `http://localhost:8000`

### Utilisation
1. **Recherche** : Tapez une ville dans la barre de recherche
2. **Rayon** : Ajustez le curseur pour définir la zone de recherche
3. **Filtres** : Cochez les filières qui vous intéressent
4. **Exploration** : Cliquez sur les pins pour voir les détails
5. **Admin** : Utilisez le bouton "Admin" pour gérer les stages

## 🔧 Configuration

### Google Maps (optionnel)
Pour activer Google Maps, remplacez `YOUR_API_KEY` dans `index.html` par votre clé API Google Maps.

### Authentification Admin
Identifiants par défaut (développement) :
- Email : any@professional-domain.com (doit contenir @ et .)
- Mot de passe : minimum 6 caractères

## 📱 Responsive Design

Le site s'adapte automatiquement aux différentes tailles d'écran :
- **Desktop** : Interface complète
- **Tablet** : Adaptation des panneaux
- **Mobile** : Layout vertical optimisé

## 🛠️ Technologies utilisées

- **Frontend** : HTML5, CSS3, JavaScript (ES6+)
- **Cartes** : Leaflet.js + OpenStreetMap
- **Icons** : Font Awesome
- **3D** : CSS3 Transforms
- **Serveur** : Python HTTP Server

## 📁 Structure des fichiers

```
site/
├── index.html          # Page principale
├── style.css           # Styles et animations
├── script.js           # Logique JavaScript
├── server.py           # Serveur de développement
└── README.md           # Documentation
```

## 🎨 Personnalisation

### Ajouter des entreprises
Modifiez le tableau `sampleCompanies` dans `script.js` :
```javascript
{
    id: 6,
    name: "Nouvelle Entreprise",
    lat: 45.764,
    lng: 4.8357,
    email: "contact@entreprise.com",
    phone: "+33 X XX XX XX XX",
    rating: 4,
    available: true,
    speciality: "nouvelle_specialite",
    country: "france"
}
```

### Modifier les catégories
Éditez la section `.categories` dans `index.html` pour ajouter de nouveaux pays ou filières.

## 🔒 Sécurité

⚠️ **Note importante** : Cette version est conçue pour le développement local. Pour une utilisation en production :
- Implémentez une authentification serveur robuste
- Ajoutez une base de données
- Configurez HTTPS
- Validez toutes les entrées utilisateur

## 🐛 Dépannage

### Le site ne se charge pas
- Vérifiez que Python est installé : `python --version`
- Essayez avec Python 3 : `python3 server.py`
- Vérifiez que le port 8000 n'est pas utilisé

### Les cartes ne s'affichent pas
- Vérifiez votre connexion internet
- Pour Google Maps, vérifiez votre clé API

### Problème de pins/marqueurs
- Vérifiez la console du navigateur (F12)
- Les données d'exemple devraient charger automatiquement

## 📞 Support

Pour toute question ou problème, consultez :
- La console développeur du navigateur (F12)
- Les logs du serveur Python
- Ce fichier README pour les configurations

---

**Bonne recherche de stage ! 🎓**