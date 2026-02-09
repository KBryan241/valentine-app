# Configuration de l'envoi d'email automatique avec EmailJS

## Étapes de configuration

### 1. Créer un compte EmailJS (Gratuit)
1. Allez sur [https://www.emailjs.com](https://www.emailjs.com)
2. Cliquez sur "Sign Up" (s'inscrire)
3. Créez un compte gratuit (200 emails/mois gratuits)

### 2. Connecter votre service email
1. Une fois connecté, allez dans **"Email Services"**
2. Cliquez sur **"Add New Service"**
3. Choisissez votre service email (Gmail recommandé):
   - **Gmail**: Plus simple et gratuit
   - Ou Yahoo, Outlook, etc.
4. Suivez les instructions pour connecter votre compte
5. Notez le **Service ID** qui s'affiche (ex: `service_abc123`)

### 3. Créer un template d'email
1. Allez dans **"Email Templates"**
2. Cliquez sur **"Create New Template"**
3. Configurez le template:
   ```
   To: {{to_email}}
   From: Valentine App
   Subject: 💗 Elle a dit OUI! 💗

   Message:
   {{message}}

   De: {{from_name}}
   Date: {{date}}
   ```
4. Sauvegardez le template
5. Notez le **Template ID** (ex: `template_xyz789`)

### 4. Obtenir votre clé publique
1. Allez dans **"Account"** → **"General"**
2. Trouvez votre **Public Key** (ex: `user_XYZ123ABC`)

### 5. Configurer dans App.jsx
Ouvrez `src/App.jsx` et remplacez:

```javascript
const EMAILJS_SERVICE_ID = 'VOTRE_SERVICE_ID' // Ex: 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'VOTRE_TEMPLATE_ID' // Ex: 'template_xyz789'
const EMAILJS_PUBLIC_KEY = 'VOTRE_PUBLIC_KEY' // Ex: 'user_XYZ123ABC'
```

## Exemple de configuration complète

```javascript
const EMAILJS_SERVICE_ID = 'service_1a2b3c4'
const EMAILJS_TEMPLATE_ID = 'template_valentine'
const EMAILJS_PUBLIC_KEY = 'eHbT9ZvK_FwX2Y1Qp'
```

## Comment ça fonctionne ?

**Nouveau flux:**
1. ✅ Elle ouvre l'application
2. ✅ Elle entre son email sur le premier écran
3. ✅ Elle voit la question "Veux-tu être ma Valentine?"
4. ✅ Quand elle clique sur "Oui":
   - Un email est **envoyé automatiquement à l'adresse qu'elle a entrée**
   - Le message sera: "💗 Elle a dit OUI! Elle veut être ta Valentine! 💗💕🎉"
   - WhatsApp s'ouvre avec votre long message d'amour pré-rempli
5. ✅ Elle reçoit l'email de confirmation en quelques secondes

**Important:** L'email est maintenant envoyé à **son adresse** (celle qu'elle a entrée), pas à la vôtre. C'est une preuve qu'elle a dit oui!

## Sécurité

- ✅ Gratuit jusqu'à 200 emails/mois
- ✅ Les clés peuvent être publiques (elles sont limitées à votre domaine)
- ✅ Pas besoin de backend/serveur
- ✅ Envoi instantané depuis le navigateur
- ✅ Validation de l'email avant de continuer

## Dépannage

**Email non reçu ?**
- Vérifiez les spams/promotions
- Vérifiez que le Service ID, Template ID et Public Key sont corrects
- Vérifiez la console du navigateur (F12) pour voir les erreurs

**Formulaire d'email ne s'affiche pas ?**
- Videz le cache du navigateur
- Vérifiez qu'il n'y a pas d'erreurs dans la console (F12)
