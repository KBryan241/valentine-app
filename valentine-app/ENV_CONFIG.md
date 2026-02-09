# Configuration du fichier .env

## Configuration requise

Le projet utilise un fichier `.env` pour stocker les configurations sensibles. Ce fichier n'est pas versionné (ajouté au .gitignore).

### 1. Créer votre fichier .env

Copiez le fichier `.env.example` vers `.env`:
```bash
cp .env.example .env
```

### 2. Remplir les variables

Ouvrez le fichier `.env` et remplissez les valeurs:

```env
# Configuration WhatsApp
VITE_WHATSAPP_MESSAGE="Votre message d'amour personnalisé ici..."

# Configuration EmailJS
VITE_EMAILJS_SERVICE_ID="votre_service_id"
VITE_EMAILJS_TEMPLATE_ID="votre_template_id"
VITE_EMAILJS_PUBLIC_KEY="votre_public_key"
```

### 3. Variables disponibles

#### VITE_WHATSAPP_MESSAGE
Le message qui sera pré-rempli dans WhatsApp quand elle clique sur "Oui". Peut être un message long sur plusieurs lignes.

#### VITE_EMAILJS_SERVICE_ID
L'ID de votre service EmailJS (voir CONFIGURATION_EMAIL.md)

#### VITE_EMAILJS_TEMPLATE_ID
L'ID de votre template EmailJS (voir CONFIGURATION_EMAIL.md)

#### VITE_EMAILJS_PUBLIC_KEY
Votre clé publique EmailJS (voir CONFIGURATION_EMAIL.md)

### Important

⚠️ **Le fichier `.env` contient des informations sensibles et ne doit PAS être commité sur Git.**

✅ Le fichier `.env` est déjà ajouté au `.gitignore`

✅ Utilisez `.env.example` comme template pour partager la structure sans exposer vos données

### En développement

Après avoir modifié le fichier `.env`, **redémarrez le serveur de développement**:
```bash
npm run dev
```

Les variables d'environnement sont chargées au démarrage de Vite.

### En production

Lorsque vous déployez l'application (sur Vercel, Netlify, etc.), ajoutez ces variables d'environnement dans le dashboard de votre plateforme de déploiement.
