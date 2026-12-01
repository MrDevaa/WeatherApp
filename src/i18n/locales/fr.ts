const fr = {
  app: {
    name: 'Weather.io',
    skipToContent: 'Aller au contenu',
  },
  nav: {
    home: 'Accueil',
    about: 'À propos',
    back: 'Retour',
  },
  preferences: {
    language: 'Langue',
    unit: 'Unité de température',
  },
  home: {
    title: 'Quel temps fait-il ?',
    subtitle: 'Cherchez une ville pour voir sa météo, puis ajoutez-la à vos favoris.',
    favoritesTitle: 'Mes villes',
    emptyTitle: 'Aucune ville suivie',
    emptyDescription:
      'Recherchez une ville ci-dessus, puis touchez l’étoile pour la retrouver ici.',
  },
  search: {
    label: 'Rechercher une ville',
    placeholder: 'Paris, Tokyo, Montréal…',
    loading: 'Recherche…',
    noResults: 'Aucune ville ne correspond à « {query} ».',
    error: 'La recherche a échoué. Vérifiez votre connexion et réessayez.',
    clear: 'Effacer la recherche',
  },
  favorites: {
    add: 'Ajouter aux favoris',
    remove: 'Retirer des favoris',
    unavailable: 'Météo indisponible',
  },
  city: {
    feelsLike: 'Ressenti {temperature}',
    highLow: 'Max. {max} · Min. {min}',
    hourly: 'Prochaines 24 heures',
    daily: 'Prévisions sur 7 jours',
    details: 'En détail',
    now: 'Maint.',
    today: 'Aujourd’hui',
    preview: 'Aperçu : ajoutez cette ville à vos favoris pour la retrouver sur l’accueil.',
  },
  details: {
    humidity: 'Humidité',
    wind: 'Vent',
    precipitation: 'Précipitations',
    pressure: 'Pression',
    uvIndex: 'Indice UV',
    sunrise: 'Lever du soleil',
    sunset: 'Coucher du soleil',
    rainChance: 'Risque de pluie',
    compass: 'N,NE,E,SE,S,SO,O,NO',
  },
  conditions: {
    clear: 'Ciel dégagé',
    'partly-cloudy': 'Partiellement nuageux',
    cloudy: 'Nuageux',
    fog: 'Brouillard',
    drizzle: 'Bruine',
    rain: 'Pluie',
    'freezing-rain': 'Pluie verglaçante',
    snow: 'Neige',
    showers: 'Averses',
    thunderstorm: 'Orage',
  },
  errors: {
    network: 'Impossible de joindre le service météo. Vérifiez votre connexion.',
    'not-found': 'Cette ville est introuvable.',
    unexpected: 'Une erreur inattendue est survenue.',
    retry: 'Réessayer',
    title: 'Oups…',
  },
  notFound: {
    title: 'Page introuvable',
    description: 'Cette page n’existe pas ou a été déplacée.',
    cta: 'Retour à l’accueil',
  },
  about: {
    title: 'À propos de Weather.io',
    intro:
      'Weather.io vous permet de suivre la météo actuelle et les prévisions des villes de votre choix.',
    howTitle: 'Comment ça marche',
    step1: 'Tapez le nom d’une ville dans la barre de recherche.',
    step2: 'Choisissez un résultat pour afficher sa météo.',
    step3: 'Touchez l’étoile pour l’ajouter à vos villes ; touchez-la à nouveau pour la retirer.',
    dataSource: 'Données météo et géocodage fournies gratuitement par {source}.',
    close: 'Fermer',
  },
} as const

export default fr
