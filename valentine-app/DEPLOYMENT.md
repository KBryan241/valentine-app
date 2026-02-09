# 🚀 Déploiement sur GitHub Pages

## ✅ Site déployé avec succès !

Votre site Valentine est maintenant en ligne à l'adresse :
**https://KBryan241.github.io/valentine-app/**

⏱️ Il peut prendre quelques minutes (5-10 min) pour être accessible la première fois.

---

## ⚠️ IMPORTANT : Configuration des variables d'environnement

Le fichier `.env` n'est **pas** déployé sur GitHub Pages pour des raisons de sécurité.
Vos variables d'environnement (EmailJS, WhatsApp message) ne sont donc **pas disponibles** en production.

### 🔧 Solutions possibles :

#### Option 1 : Hardcoder les valeurs (Simple mais pas sécurisé)
Remplacez dans `App.jsx` :
```javascript
const WHATSAPP_MESSAGE = import.meta.env.VITE_WHATSAPP_MESSAGE
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
// etc...
```

Par :
```javascript
const WHATSAPP_MESSAGE = "Ton message WhatsApp complet ici..."
const EMAILJS_SERVICE_ID = "service_qejdhd5"
// etc...
```

Puis redéployer avec `npm run deploy`

#### Option 2 : Utiliser GitHub Actions (Recommandé mais plus complexe)
1. Aller sur votre dépôt GitHub
2. Settings → Secrets and variables → Actions
3. Ajouter les secrets :
   - `VITE_WHATSAPP_MESSAGE`
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
4. Créer un workflow GitHub Actions qui build avec ces secrets

---

## 🔄 Redéployer après des modifications

```bash
npm run deploy
```

Cette commande va :
1. Builder l'application (`npm run build`)
2. Déployer le dossier `dist` sur la branche `gh-pages`

---

## 📱 Tester le site

Une fois en ligne, testez :
- ✅ L'affichage responsive (mobile/desktop)
- ⚠️ Les emails (EmailJS) - Ne fonctionneront pas sans variables d'environnement
- ⚠️ WhatsApp - Ne fonctionnera pas sans variables d'environnement

---

## 🛠️ Commandes utiles

- `npm run dev` - Lancer en local
- `npm run build` - Builder pour production
- `npm run deploy` - Déployer sur GitHub Pages
