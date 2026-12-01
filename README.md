# ☁️ Weather.io

Application météo moderne construite avec **Vue 3** et **TypeScript**.

Recherchez n’importe quelle ville du monde, consultez sa météo en temps réel, ses prévisions heure
par heure et sur 7 jours, puis ajoutez-la à vos favoris pour la retrouver en un clic.

---

## Sommaire

1. [Fonctionnalités](#-fonctionnalités)
2. [Installation et lancement](#-installation-et-lancement)
3. [Commandes disponibles](#-commandes-disponibles)
4. [L’API météo utilisée](#-lapi-météo-utilisée)
5. [Technologies](#-technologies)
6. [Organisation du code](#-organisation-du-code)
7. [Comment le code fonctionne](#-comment-le-code-fonctionne)
8. [Principes SOLID appliqués](#-principes-solid-appliqués)
9. [Tests](#-tests)
10. [Guides pratiques](#-guides-pratiques)

---

## ✨ Fonctionnalités

| Fonctionnalité            | Détail                                                                                    |
| ------------------------- | ----------------------------------------------------------------------------------------- |
| 🔍 Recherche de villes    | Suggestions pendant la frappe, navigation au clavier (↑ ↓ Entrée Échap)                   |
| 🌡️ Météo actuelle         | Température, ressenti, conditions, max/min du jour                                        |
| 🕐 Prévisions horaires    | Les 24 prochaines heures avec le risque de pluie                                          |
| 📅 Prévisions sur 7 jours | Avec une barre qui situe les températures de chaque jour dans la semaine                  |
| 📊 Détails                | Humidité, vent et direction, précipitations, indice UV, lever/coucher du soleil, pression |
| ⭐ Favoris                | Ajout/retrait d’un clic, sauvegardés dans le navigateur                                   |
| 🎨 Ambiance dynamique     | Le fond change selon la météo et l’heure (soleil, nuit, pluie, neige, orage, brouillard)  |
| 🌍 Bilingue               | Français / anglais, détection automatique de la langue du navigateur                      |
| 🌡️ Unités                 | Bascule °C / °F                                                                           |
| ♿ Accessible             | Navigation clavier, lecteurs d’écran, respect du réglage « réduire les animations »       |
| 📱 Responsive             | S’adapte du mobile au grand écran                                                         |

Vos préférences (langue, unité) et vos villes favorites sont mémorisées entre deux visites.

---

## 🚀 Installation et lancement

### Prérequis

- **Node.js 20.19 ou plus récent** — la version 22 ou 24 (LTS) est recommandée.
  Vérifiez votre version avec `node -v`.

### Étapes

```bash
# 1. Récupérer le projet
git clone https://github.com/MrDevaa/WeatherApp.git
cd WeatherApp

# 2. Installer les dépendances
npm install

# 3. Lancer l'application
npm run dev
```

Ouvrez ensuite **http://localhost:5173** dans votre navigateur.

> Aucune clé API ni fichier `.env` n’est nécessaire : l’application fonctionne immédiatement.

---

## 🛠️ Commandes disponibles

| Commande             | À quoi elle sert                                                                   |
| -------------------- | ---------------------------------------------------------------------------------- |
| `npm run dev`        | Lance le serveur de développement (rechargement automatique à chaque modification) |
| `npm run build`      | Vérifie les types puis crée la version de production dans `dist/`                  |
| `npm run preview`    | Sert localement la version de production pour la tester                            |
| `npm run test`       | Lance les tests en continu (relancés à chaque modification)                        |
| `npm run test:run`   | Lance les tests une seule fois                                                     |
| `npm run type-check` | Vérifie uniquement les types TypeScript                                            |
| `npm run lint`       | Analyse le code avec ESLint et corrige ce qui peut l’être                          |
| `npm run format`     | Met en forme le code avec Prettier                                                 |

---

## 🌐 L’API météo utilisée

Les données viennent d’**[Open-Meteo](https://open-meteo.com/)**, une API météo :

- ✅ **gratuite** pour un usage non commercial (environ 10 000 appels par jour) ;
- ✅ **sans clé ni inscription** — aucun secret à protéger dans le code ;
- ✅ basée sur les grands services météo nationaux (Météo-France, DWD, NOAA…).

Deux services sont utilisés :

| Service    | Adresse                                          | Rôle                                   |
| ---------- | ------------------------------------------------ | -------------------------------------- |
| Prévisions | `https://api.open-meteo.com/v1/forecast`         | Météo actuelle, horaire et journalière |
| Géocodage  | `https://geocoding-api.open-meteo.com/v1/search` | Trouver une ville à partir de son nom  |

> **Pourquoi pas OpenWeather ?** La première version utilisait l’API « One Call 2.5 »
> d’OpenWeather, qui a été arrêtée. Sa remplaçante (3.0) demande une carte bancaire.
> Open-Meteo offre les mêmes données sans ces contraintes.

---

## 🧰 Technologies

| Outil                                         | Rôle dans le projet                                       |
| --------------------------------------------- | --------------------------------------------------------- |
| [Vue 3.5](https://vuejs.org/)                 | Framework d’interface (Composition API, `<script setup>`) |
| [TypeScript](https://www.typescriptlang.org/) | Typage du code, détection des erreurs avant l’exécution   |
| [Vite 8](https://vite.dev/)                   | Serveur de développement et build                         |
| [Vue Router 5](https://router.vuejs.org/)     | Navigation entre les pages                                |
| [Pinia 4](https://pinia.vuejs.org/)           | État partagé (favoris, préférences)                       |
| [vue-i18n 11](https://vue-i18n.intlify.dev/)  | Traductions français / anglais                            |
| [Tailwind CSS 4](https://tailwindcss.com/)    | Styles                                                    |
| [Lucide](https://lucide.dev/)                 | Icônes d’interface                                        |
| [Vitest](https://vitest.dev/)                 | Tests unitaires                                           |
| ESLint + Prettier                             | Qualité et mise en forme du code                          |

Les icônes météo animées sont dessinées en SVG directement dans le projet, sans bibliothèque.

---

## 📁 Organisation du code

```
WeatherApp/
├── public/                  Fichiers servis tels quels (favicon)
├── src/
│   ├── main.ts              Point d’entrée : crée l’application et branche les plugins
│   ├── App.vue              Composant racine : fond, en-tête, zone des pages
│   │
│   ├── domain/              🧠 Le « métier » : types et règles pures
│   │   ├── location.ts          Une ville (nom, région, coordonnées…)
│   │   ├── forecast.ts          Les prévisions (actuelles, horaires, journalières)
│   │   ├── weather-condition.ts Les conditions météo (soleil, pluie, neige…)
│   │   ├── weather-scene.ts     Quelle ambiance de fond pour quelle météo
│   │   ├── preferences.ts       Langue, unité, conversion °C → °F
│   │   └── errors.ts            Les types d’erreurs de l’application
│   │
│   ├── services/            🔌 Tout ce qui communique avec l’extérieur
│   │   ├── http/                Client HTTP (requêtes, délai max, erreurs)
│   │   ├── weather/             Fournisseur de météo (Open-Meteo)
│   │   ├── geocoding/           Recherche de villes (Open-Meteo)
│   │   └── storage/             Sauvegarde dans le navigateur (localStorage)
│   │
│   ├── app/services.ts      🔧 Assemble les services : le seul fichier qui choisit les implémentations
│   │
│   ├── stores/              📦 État partagé entre les pages (Pinia)
│   │   ├── favorites.ts         Villes favorites
│   │   ├── preferences.ts       Langue et unité choisies
│   │   └── scene.ts             Ambiance de fond actuelle
│   │
│   ├── composables/         ♻️ Logique réutilisable
│   │   ├── useCitySearch.ts       Recherche avec délai de frappe
│   │   ├── useLocationForecast.ts Charge une ville et ses prévisions
│   │   ├── useFavoriteSnapshots.ts Météo de tous les favoris en une requête
│   │   ├── useAsyncTask.ts        Chargement / succès / erreur, annulation des requêtes obsolètes
│   │   ├── useFormatters.ts       Affichage des dates, heures et températures
│   │   └── …
│   │
│   ├── components/          🧩 Composants d’affichage
│   │   ├── ui/                  Briques génériques : bouton, panneau, fenêtre, sélecteur…
│   │   ├── weather/             Icône animée, prévisions, détails…
│   │   ├── search/              Barre de recherche
│   │   ├── favorites/           Liste et cartes des favoris
│   │   └── layout/              En-tête, fond animé, fenêtre « À propos »
│   │
│   ├── views/               📄 Les pages : accueil, ville, page introuvable
│   ├── router/              🧭 Les routes (/ , /city/:id, 404)
│   ├── i18n/                🌍 Traductions (fr.ts, en.ts)
│   └── styles/main.css      🎨 Thème, effet « verre », dégradés d’ambiance
│
├── index.html               Page HTML de départ
├── vite.config.ts           Configuration de Vite (plugins Vue et Tailwind)
├── vitest.config.ts         Configuration des tests
├── tsconfig*.json           Configuration TypeScript (app, tests, outils)
├── eslint.config.js         Règles de qualité du code
└── .prettierrc.json         Règles de mise en forme
```

Les tests sont placés à côté du code qu’ils vérifient, dans des dossiers `__tests__/`.

---

## ⚙️ Comment le code fonctionne

Le code est découpé en **couches**. Chaque couche ne connaît que celle du dessous :

```
   ┌──────────────────────────────────────────────┐
   │  views/ + components/      Affichage         │  « Quoi montrer »
   └──────────────────────┬───────────────────────┘
                          ▼
   ┌──────────────────────────────────────────────┐
   │  composables/ + stores/    Logique et état   │  « Quand charger, quoi garder »
   └──────────────────────┬───────────────────────┘
                          ▼
   ┌──────────────────────────────────────────────┐
   │  Interfaces des services   (contrats)        │  « Ce dont on a besoin »
   └──────────────────────┬───────────────────────┘
                          ▼
   ┌──────────────────────────────────────────────┐
   │  Open-Meteo, localStorage  (implémentations) │  « Comment on l’obtient »
   └──────────────────────────────────────────────┘

        domain/ (types et règles) est utilisé par toutes les couches.
```

### Exemple : ce qui se passe quand vous ouvrez la page d’une ville

1. Le **routeur** reçoit `/city/2988507` et affiche `CityView.vue` avec l’identifiant `2988507`.
2. La page appelle le composable **`useLocationForecast`**, qui :
   - cherche la ville dans vos **favoris**, sinon la demande au **service de géocodage** ;
   - demande ses prévisions au **service météo**.
3. Le service **Open-Meteo** fait la requête HTTP, puis **traduit** la réponse brute de l’API
   en objets du domaine (`Forecast`). Le reste de l’application ne voit jamais le format d’Open-Meteo.
4. Pendant le chargement, un **squelette** s’affiche. En cas d’erreur, un message traduit
   et un bouton « Réessayer » apparaissent.
5. Une fois les données reçues, la page affiche les composants météo et **change l’ambiance du fond**
   selon le temps et l’heure.

### Quelques choix importants

- **Annulation automatique** : si vous tapez vite dans la recherche, seules les requêtes
  les plus récentes comptent. Une réponse lente et ancienne ne peut jamais écraser une plus récente.
- **Une seule requête pour tous les favoris**, quel que soit leur nombre.
- **Données de sauvegarde vérifiées** : si le `localStorage` contient des données corrompues,
  elles sont ignorées au lieu de faire planter l’application.
- **Températures stockées en °C** : la conversion en °F ne se fait qu’à l’affichage.
- **URL partageables** : `/city/2988507` désigne toujours Paris. Seuls des identifiants numériques
  sont acceptés ; toute autre adresse mène à la page « introuvable ».

---

## 🏛️ Principes SOLID appliqués

| Principe                           | Signification                                  | Dans ce projet                                                                                                                         |
| ---------------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **S** — Responsabilité unique      | Chaque élément a un seul rôle                  | Le client HTTP fait des requêtes, le fournisseur météo traduit les données, le composant affiche. Aucun ne fait le travail d’un autre. |
| **O** — Ouvert / fermé             | On ajoute sans modifier l’existant             | Pour un nouveau fournisseur météo, on **ajoute** une classe, sans toucher aux composants.                                              |
| **L** — Substitution de Liskov     | Une implémentation peut en remplacer une autre | Tout `WeatherProvider` est interchangeable ; les tests utilisent de faux services à la place des vrais.                                |
| **I** — Ségrégation des interfaces | Des contrats petits et ciblés                  | `ForecastProvider` (une ville) et `SnapshotProvider` (plusieurs villes) sont séparés ; `KeyValueStorage` n’expose que 3 méthodes.      |
| **D** — Inversion des dépendances  | Dépendre d’abstractions, pas d’implémentations | Les composants reçoivent des **interfaces** via `provide/inject`. Seul `src/app/services.ts` connaît Open-Meteo et `localStorage`.     |

---

## 🧪 Tests

```bash
npm run test:run
```

Les tests vérifient notamment :

- la **traduction des données Open-Meteo** vers le modèle de l’application ;
- la **correspondance** entre les codes météo officiels (WMO) et les conditions affichées ;
- le **client HTTP** (erreurs réseau, page introuvable, paramètres d’URL) ;
- la **sauvegarde** des favoris, y compris face à des données corrompues ;
- l’**annulation** des requêtes obsolètes ;
- les **favoris** (ajout, retrait, pas de doublon) ;
- les **traductions** (chaque condition météo existe en français et en anglais) ;
- les **routes** (identifiants valides et invalides) ;
- l’**affichage** d’une carte de ville, en °C et en °F.

Aucun test n’appelle la vraie API : ils utilisent de faux services et restent donc rapides et fiables.

---

## 📘 Guides pratiques

### Ajouter une langue

1. Copiez `src/i18n/locales/en.ts` en `src/i18n/locales/es.ts` et traduisez les textes.
   TypeScript signale toute clé manquante.
2. Ajoutez `'es'` dans `SUPPORTED_LOCALES` (`src/domain/preferences.ts`).
3. Déclarez la langue dans `src/i18n/index.ts` et ajoutez le bouton dans `AppHeader.vue`.

### Changer de fournisseur météo

1. Créez une classe qui implémente l’interface `WeatherProvider`
   (`src/services/weather/weather-provider.ts`). Elle doit renvoyer les types du dossier `domain/`.
2. Remplacez `OpenMeteoWeatherProvider` par votre classe dans `src/app/services.ts`.

C’est tout : aucun composant ni aucune page n’a besoin d’être modifié.

### Ajouter une condition météo

1. Ajoutez-la dans `src/domain/weather-condition.ts`.
2. TypeScript indique alors tous les endroits à compléter : son dessin dans `WeatherIcon.vue`,
   son ambiance dans `weather-scene.ts` et ses traductions.

---

## 📄 Crédits

- Données météo : [Open-Meteo](https://open-meteo.com/) (licence CC BY 4.0)
- Icônes d’interface : [Lucide](https://lucide.dev/)
- Police : [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
