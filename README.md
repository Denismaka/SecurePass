# 🔐 SecurePass

**SecurePass** est un générateur de mots de passe sécurisé et moderne, développé avec HTML, CSS et JavaScript vanilla. Il utilise l'API Web Crypto pour générer des mots de passe cryptographiquement sûrs.

![SecurePass](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## ✨ Fonctionnalités

### 🔒 Sécurité Avancée
- **Web Crypto API** : Génération cryptographiquement sûre (remplace `Math.random()`)
- **Validation intelligente** : Vérification des configurations impossibles
- **Indicateur de force** : Score détaillé avec 5 niveaux de sécurité
- **Estimation de crackage** : Temps estimé pour casser le mot de passe

### 🎨 Interface Moderne
- **Mode sombre/clair** : Basculement entre thèmes avec sauvegarde automatique
- **Design responsive** : Optimisé pour mobile, tablette et desktop
- **Animations fluides** : Transitions et effets visuels modernes
- **Notifications toast** : Retours visuels pour toutes les actions

### ⚡ Fonctionnalités Pratiques
- **Presets rapides** : 4 configurations prédéfinies (Simple, Moyen, Fort, Très fort)
- **Historique** : Sauvegarde des 20 derniers mots de passe générés
- **Export/Import** : Sauvegarde et restauration de vos configurations
- **Copie en un clic** : Copie rapide dans le presse-papiers

### 🎯 Options de Personnalisation
- **Longueur ajustable** : De 4 à 128 caractères
- **Types de caractères** :
  - Minuscules (a-z)
  - Majuscules (A-Z)
  - Chiffres (0-9)
  - Symboles (! @ # $ % ^ & *)
  - Espaces
- **Exclusion des doublons** : Option pour éviter les répétitions
- **Génération automatique** : Mise à jour en temps réel lors des changements

## 🚀 Installation

### Méthode 1 : Téléchargement Direct
1. Clonez ou téléchargez ce repository
2. Ouvrez `index.html` dans votre navigateur
3. C'est tout ! Aucune dépendance requise.

### Méthode 2 : Serveur Local
```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (http-server)
npx http-server

# Avec PHP
php -S localhost:8000
```

Puis ouvrez `http://localhost:8000` dans votre navigateur.

## 📖 Utilisation

### Génération Basique
1. Ajustez la longueur avec le slider
2. Sélectionnez les types de caractères souhaités
3. Cliquez sur "Générer un mot de passe"
4. Le mot de passe apparaît avec son indicateur de force
5. Cliquez sur l'icône de copie pour copier dans le presse-papiers

### Presets Rapides
Utilisez les boutons de presets pour appliquer rapidement des configurations :
- **Simple** : 8 caractères, minuscules uniquement
- **Moyen** : 12 caractères, lettres et chiffres
- **Fort** : 16 caractères, tous types sauf symboles
- **Très fort** : 24 caractères, tous types de caractères

### Historique
- Cliquez sur l'icône horloge pour voir l'historique
- Copiez n'importe quel mot de passe depuis l'historique
- Effacez l'historique si nécessaire

### Export/Import
- **Exporter** : Sauvegardez vos paramètres dans un fichier JSON
- **Importer** : Restaurez une configuration précédente

### Mode Sombre
- Cliquez sur l'icône lune/soleil dans le header
- Le thème est sauvegardé automatiquement

## 🎨 Niveaux de Force

L'indicateur de force évalue votre mot de passe selon plusieurs critères :

- **Très faible** (Rouge) : < 20 points - Risque élevé
- **Faible** (Orange) : 20-40 points - Risque modéré
- **Moyen** (Jaune) : 40-60 points - Sécurité acceptable
- **Fort** (Vert clair) : 60-80 points - Bonne sécurité
- **Très fort** (Bleu) : 80-100 points - Sécurité maximale

### Critères d'évaluation
- Longueur du mot de passe
- Variété des caractères utilisés
- Présence de répétitions
- Détection de séquences communes

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes avec variables CSS
- **JavaScript (ES6+)** : Logique et interactions
- **Web Crypto API** : Génération sécurisée
- **Ionicons** : Bibliothèque d'icônes
- **LocalStorage API** : Sauvegarde locale

## 📱 Compatibilité

- ✅ Chrome/Edge (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Opera (dernières versions)
- ✅ Navigateurs mobiles (iOS Safari, Chrome Mobile)

## 🔐 Sécurité

- **Génération cryptographique** : Utilisation de `crypto.getRandomValues()`
- **Aucune transmission réseau** : Tout se passe localement dans le navigateur
- **Pas de tracking** : Aucune collecte de données
- **Historique local uniquement** : Stockage dans le navigateur

## 📝 Structure du Projet

```
SecurePass/
│
├── index.html          # Structure HTML
├── style.css           # Styles et thèmes
├── app.js              # Logique JavaScript
└── README.md           # Documentation
```

## 🎯 Fonctionnalités Futures

- [ ] Validation contre les listes de mots de passe courants
- [ ] Génération de phrases de passe (passphrases)
- [ ] Export QR Code pour partage sécurisé
- [ ] Mode hors ligne complet (Service Worker)
- [ ] Génération en masse de mots de passe
- [ ] Analyse de fuite de données (Have I Been Pwned)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation
- Optimiser le code

## 📄 Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer.

## 👨‍💻 Auteur

Développé avec ❤️ par **Denis Maka**

## 📬 Contact

Pour toute question, collaboration ou devis :

- **Email** : makadenis370@gmail.com

- **Téléphone** : +243 818 252 385 / +243 997 435 030

- **Réseaux sociaux** :

  - [Twitter](https://twitter.com/MakaDenis3)

  - [LinkedIn](https://www.linkedin.com/in/Denismaka)

  - [GitHub](https://github.com/Denismaka)

  - [Facebook](https://www.facebook.com/Denismaka)

---

⭐ Si ce projet vous a été utile, n'hésitez pas à lui donner une étoile !

Made with ❤️ by Denis Maka

