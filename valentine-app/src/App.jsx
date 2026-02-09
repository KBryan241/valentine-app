import { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import './App.css'
import image1 from './assets/images/image1.jpeg'
import image2 from './assets/images/image2.jpeg'
import image3 from './assets/images/image3.jpeg'
import image5 from './assets/images/image5.jpeg'
import image6 from './assets/images/image6.jpeg'

function App() {
  // Message WhatsApp (hardcodé pour production)
  const WHATSAPP_MESSAGE = `Hey babe ,

(je te salue parce que azy c'est un message automatique qui va etre envoyer je sais pas si je t'aurais dis bonjour ou pas)

En cette Saint-Valentin, oui je sais pas très original comme debut , tu sais quoi ignore le debut et fait comme si le message commence.........dans 3...2.....1... Maintenant
Mon cœur déborde de tellement d'émotion au quotidien que les mots me semblent trop petits pour ce que je ressens pour toi. Je profite de la saint valentin pour en dire plein mais j'ai envie de te dire ce genre de chose au quotidien en vérité.Tu es plus qu'une personne dans ma vie ,tu es la chaleur qui me rassure(oui oui meme si je me ontre pas toujours), la joie qui me surprend même dans les jours ordinaires,je decouvre des nouvelles facette de moi avec toi ,tant sur le plan amour que sur le plan possessif ,maniaque gaga de sa meuf (quoique c'est toujours de l'amour non🤣🤣).

Depuis que tu es là, tout a une saveur différente. Mes pensées te cherchent sans effort, mon sourire te reconnaît avant même que je m'en rende compte(oui oui c'est dingue han). Tu es devenue cette présence qui me manque même quand tu viens juste de partir(et imagine maintenant), cette évidence qui fait battre mon cœur un peu plus fort, un peu plus vite.

J'aime ta façon d'être, ta lumière, ta sensibilité, ta force, tes détails(flemmarde mais perfectionniste c'est un mélange assez spécial han🤣🤣) que peu de gens voient mais que moi je chéris profondément. Avec toi, aimer n'est pas un effort ,même si des fois ça m'arrive de me poser des question je te mens pas mais c'est un élan naturel, doux et puissant à la fois(un peu trop meme).

Je te choisis aujourd'hui, et je te choisirais encore, dans le calme comme dans le chaos, dans les rires comme dans les silences. Merci d'exister, merci d'être toi, merci d'être à moi d'une manière si belle et si vraie. Oui je suis têtu, borné tout ce que tu veux mais c'est parce que je t'aime ça , y a que l'amour qui rend aussi bete askip.

Bonne Saint-Valentin, mon cœur. Je t'aime plus que mes mots ne savent le dire. 💖`

  // Configuration EmailJS (hardcodée pour production)
  const EMAILJS_SERVICE_ID = "service_qejdhd5"
  const EMAILJS_TEMPLATE_ID = "template_pu5xlhf"
  const EMAILJS_PUBLIC_KEY = "GRhQ-6KgjXlMPwpTK"

  const [userEmail, setUserEmail] = useState('') // Email entré par l'utilisateur
  const [userWhatsapp, setUserWhatsapp] = useState('') // Numéro WhatsApp entré par l'utilisateur
  const [emailSubmitted, setEmailSubmitted] = useState(false) // Si l'email a été soumis
  const [showResponse, setShowResponse] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [yesButtonScale, setYesButtonScale] = useState(1)
  const [attempts, setAttempts] = useState(0)
  const [teasingPhrase, setTeasingPhrase] = useState('')
  const [isMobile, setIsMobile] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isShaking, setIsShaking] = useState(false)
  const [emailSending, setEmailSending] = useState(false)

  const images = [
    image1,
    image2,
    image3
  ]

  const phrases = [
    "Hmm… je soupçonne ton doigt d'avoir glissé. On réessaie ? 👀💕",
    "Le bouton 'Oui' te fait de l'œil ! 👀💕",
    "Tu viens de briser… au moins 3 de mes scénarios romantiques imaginaires.🥺",
    "Encore un essai ? Le bouton 'Oui' grandit pour toi ! 💗",
    "Refuser d’être ma Valentine est autorisé… mais dangereux pour ton quota de câlins. 😘",
    "Le bouton 'Oui' devient ÉNORME ! C'est un signe ! ✨",
    "Intéressant… très intéressant… donc tu préfères être ma super Valentine ? 💝",
    "Regarde comme le bouton 'Oui' est tentant ! 😍",
    "Tu fais durer le suspense ! J'adore 🥰",
    "Plot twist : ton cœur a déjà voté oui. 💘"
  ]

  // IMPORTANT : Initialiser EmailJS au chargement du composant
  useEffect(() => {
    // Initialiser EmailJS avec votre clé publique
    emailjs.init(EMAILJS_PUBLIC_KEY)
  }, [])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleEmailSubmit = (e) => {
    e.preventDefault()
    if (userEmail && userEmail.includes('@') && userWhatsapp && userWhatsapp.length >= 8) {
      setEmailSubmitted(true)
    }
  }

  const handleYes = () => {
    // Ne permettre le clic sur Oui que si Non a été cliqué au moins une fois
    if (attempts === 0) {
      return
    }

    setShowResponse(true)
    setEmailSending(true)

    // Envoyer l'email automatiquement via EmailJS
    const templateParams = {
      email: userEmail, // Variable {{email}} utilisée dans votre template EmailJS
      to_email: userEmail // Au cas où vous utiliseriez to_email dans le template
    }

    emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    ).then(
      (response) => {
        setEmailSending(false)},
      (error) => {
        setEmailSending(false)
      }
    )

    // Ouvrir WhatsApp avec le message pré-rempli
    const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE)
    const whatsappUrl = `https://wa.me/${userWhatsapp}?text=${encodedMessage}`

    // Ouvrir dans un nouvel onglet/fenêtre après que les animations soient terminées (3.5 secondes)
    setTimeout(() => {
      window.open(whatsappUrl, '_blank')
    }, 3500)
  }

  const handleNo = () => {
    if (isMobile) {
      // Sur mobile : grossir le bouton Oui et afficher une phrase
      setAttempts(prev => prev + 1)
      setYesButtonScale(prev => Math.min(prev + 0.3, 3.5))
      setTeasingPhrase(phrases[Math.min(attempts, phrases.length - 1)])
      // Changer l'image à chaque clic
      setCurrentImageIndex(prev => (prev + 1) % images.length)
      // Faire vibrer le téléphone
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]) // Vibration pattern: 100ms, pause 50ms, 100ms
      }
      // Déclencher l'animation de shake visuelle
      setIsShaking(true)
      setTimeout(() => setIsShaking(false), 500)
    } else {
      // Sur desktop : afficher une phrase
      setAttempts(prev => prev + 1)
      setTeasingPhrase(phrases[Math.min(attempts, phrases.length - 1)])
    }
  }

  const handleNoHover = () => {
    // Ne rien faire si le bouton est désactivé (dernier message affiché)
    if (attempts >= phrases.length) {
      return
    }

    if (!isMobile) {
      // Déplace le bouton à une position aléatoire (desktop seulement)
      // Limiter le déplacement pour garder le bouton visible à l'écran
      const maxX = 250 // Limiter le déplacement horizontal
      const maxY = 150 // Limiter le déplacement vertical
      const randomX = (Math.random() - 0.5) * maxX
      const randomY = (Math.random() - 0.5) * maxY

      setNoButtonPosition({ x: randomX, y: randomY })

      // Augmente la taille du bouton "Oui"
      setAttempts(prev => prev + 1)
      setYesButtonScale(prev => Math.min(prev + 0.2, 3))
      setTeasingPhrase(phrases[Math.min(attempts, phrases.length - 1)])
    }
  }

  return (
    <div className={`valentine-container ${isShaking ? 'shake' : ''}`}>
      {!emailSubmitted ? (
        // Écran 1: Demande d'email
        <>
          <div className="floating-heart heart-1">💗</div>
          <div className="floating-heart heart-2">💗</div>
          <div className="floating-heart heart-3">💗</div>

          <div className="content email-content">
            <h1 className="title">💗 Hello belle demoiselle 💗</h1>
            <p className="subtitle">Avant de commencer, j'ai besoin de quelques infos...</p>

            <form onSubmit={handleEmailSubmit} className="email-form">
              <input
                type="email"
                placeholder="ton.email@example.com"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="email-input"
                required
              />
              <input
                type="tel"
                placeholder="Ton numéro WhatsApp (ex: 241xxxxxxxx)"
                value={userWhatsapp}
                onChange={(e) => setUserWhatsapp(e.target.value.replace(/[^0-9]/g, ''))}
                className="email-input"
                required
                minLength="8"
              />
              <p className="helper-text">📱 Format international sans + (ex: 241xxxxxxxx)</p>
              <button type="submit" className="email-submit-btn">
                Continuer 💕
              </button>
            </form>
          </div>
        </>
      ) : !showResponse ? (
        // Écran 2: Question Valentine
        <>
          <div className="floating-heart heart-1">💗</div>
          <div className="floating-heart heart-2">💗</div>
          <div className="floating-heart heart-3">💗</div>

          <div className="content">
            <h1 className="title">💗 Hey demoiselle de mon coeur 💗</h1>
            <p className="subtitle">J'ai une petite question très importante...</p>

            <div className="image-placeholder">
              <img
                src={attempts === 0 ? image5 : images[currentImageIndex]}
                alt={attempts === 0 ? "Image de base" : `Image ${currentImageIndex + 1}`}
                className="valentine-image"
              />
            </div>

            <h2 className="question">Voulez-vous être ma Valentine ?</h2>

            {teasingPhrase && (
              <p className="teasing-phrase">{teasingPhrase}</p>
            )}

            <div className="buttons-container">
              <div className="buttons">
                <button
                  className="btn-yes"
                  onClick={handleYes}
                  style={{ transform: `scale(${yesButtonScale})` }}
                  disabled={emailSending}
                >
                  {emailSending ? 'Envoi...' : 'Oui! 💗'}
                </button>
                <button
                  className="btn-no"
                  onClick={handleNo}
                  onMouseEnter={handleNoHover}
                  style={{
                    transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                    transition: 'transform 0.3s ease'
                  }}
                  disabled={attempts >= phrases.length}
                >
                  Non
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        // Écran 3: Succès
        <>
          {/* Écran de succès avec cœurs tombants */}
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="falling-heart"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
                fontSize: `${1 + Math.random() * 1.5}rem`
              }}
            >
              💗
            </div>
          ))}

          <div className="content success-content">
            <h1 className="success-title">Je le savais !!</h1>
            <p className="success-subtitle">Tu es officiellement ma Valentine</p>

            <div className="image-placeholder success-image">
              <img
                src={image6}
                alt="Ma Valentine"
                className="valentine-image"
              />
            </div>

            <div className="hearts-row">
              <span className="heart-icon">💗</span>
              <span className="heart-icon orange">🧡</span>
              <span className="heart-icon">💗</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default App
