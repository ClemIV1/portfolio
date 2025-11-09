# 📧 Configuration EmailJS - Guide complet

## 🚀 Étapes à suivre

### 1. **Créer un compte EmailJS**
1. Aller sur [emailjs.com](https://www.emailjs.com/)
2. Cliquer sur "Sign Up" 
3. Créer un compte avec votre email
4. Confirmer votre email dans votre boîte de réception

### 2. **Configurer un service email**
1. Dans le dashboard EmailJS → **Email Services**
2. Cliquer **"Add New Service"**
3. Choisir **Gmail** (recommandé)
4. Connecter votre compte Gmail (longyxabi64@gmail.com)
5. Autoriser EmailJS à accéder à votre compte
6. **Noter le Service ID** (ex: service_abc123)

### 3. **Créer un template d'email**
1. Aller dans **Email Templates**
2. Cliquer **"Create New Template"**
3. Configurer le template comme ceci :

**Subject:** Nouveau message de {{from_name}} - {{subject}}

**Body:**
```
Bonjour Xabi,

Vous avez reçu un nouveau message depuis votre portfolio :

De : {{from_name}}
Email : {{from_email}}
Sujet : {{subject}}

Message :
{{message}}

---
Message envoyé automatiquement depuis votre portfolio
Répondez directement à cet email pour contacter {{from_name}}
```

4. **Noter le Template ID** (ex: template_0365948)

### 4. **Récupérer la clé publique**
1. Aller dans **Account** → **General**
2. Copier la **Public Key** (ex: user_def456)

### 5. **Modifier votre code**
Ouvrir le fichier `portfolio.js` et remplacer :

```javascript
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'user_VOTRE_CLE_PUBLIQUE',     // Remplacer ici
    SERVICE_ID: 'service_VOTRE_SERVICE_ID',    // Remplacer ici  
    TEMPLATE_ID: 'template_0365948'  // Template ID actuel
};
```

## ✅ Test du système

1. **Sauvegarder** tous les fichiers
2. **Ouvrir** votre portfolio dans le navigateur
3. **Remplir** le formulaire de contact
4. **Envoyer** un message test
5. **Vérifier** votre email (longyxabi64@gmail.com)

## 🔧 Fonctionnement

- **Si EmailJS configuré** : Email envoyé automatiquement
- **Si non configuré** : Fallback vers mailto (client email)
- **Notifications visuelles** : Succès/Erreur affichées
- **Validation** : Vérification email et champs requis

## 💡 Avantages EmailJS

✅ **Gratuit** jusqu'à 200 emails/mois  
✅ **Pas de serveur** nécessaire  
✅ **Sécurisé** (pas d'exposition d'API)  
✅ **Fiable** (service professionnel)  
✅ **Analytics** inclus  

## 🆘 Support

Si vous rencontrez des problèmes :
1. Vérifier les clés dans `portfolio.js`
2. Vérifier la console du navigateur (F12)
3. Tester avec un email simple d'abord

**Le système fonctionne déjà** - il faut juste ajouter vos clés EmailJS ! 🚀