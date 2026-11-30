# IoT ReactApp

Application mobile de suivi de la température et de l’humidité pour un capteur ESP8266. Le prototype fonctionne dans Expo Go et affiche des mesures simulées.

## Fonctionnalités

- **Connexion** — écran de démonstration qui ouvre l’accueil via **Sign In**, même si les champs sont vides.
- **Accueil** — aperçu des mesures et graphique avec sélection de la température ou de l’humidité.
- **Historique** — filtres par date ou période, moyennes et détail de chaque mesure.
- **Dashboard** — état simulé de l’ESP8266, graphique interactif à deux séries et valeurs minimales et maximales.
- **Profil** — édition du nom et de l’adresse e-mail pendant la session, puis retour à l’écran de connexion via **Se déconnecter**.

Les mesures sont générées localement. La communication avec l’ESP8266, l’authentification et le stockage permanent des modifications du profil restent à intégrer.

## Stack technique

| Technologie | Utilisation |
| --- | --- |
| React 19.3 et React Native 0.88 | Interface mobile Android et iOS |
| Expo SDK 58 et Expo Go | Exécution et test sur téléphone |
| TypeScript 6 | Typage et vérification statique |
| Expo Router | Navigation basée sur les fichiers de `src/app/` |
| ESLint et `eslint-config-expo` | Analyse du code |

Les graphiques utilisent des composants React Native. `@expo/vector-icons` fournit les icônes, `expo-status-bar` gère le style de la barre d’état et `react-native-safe-area-context` adapte la mise en page aux zones sûres. Expo Router s’appuie également sur `expo-constants`, `expo-linking` et `react-native-screens`.

### Plugins de configuration Expo

Les deux plugins sont déclarés dans [`app.json`](./app.json).

| Plugin | Rôle |
| --- | --- |
| `expo-router` | Intégration du routage à la configuration Expo |
| `expo-font` | Configuration des polices côté natif. Les jeux d’icônes de l’application utilisent des polices. |

## Démarrer avec Expo Go

1. Installe Node.js et npm sur ton ordinateur, ainsi qu’Expo Go compatible avec le SDK 58 sur ton téléphone.
2. Ouvre le dossier du projet dans VS Code et lance ces commandes dans son terminal intégré.

```sh
npm ci
npm start
```

3. Connecte le téléphone et l’ordinateur au même réseau Wi-Fi. Scanne le QR code dans Expo Go sur Android ou avec l’appareil photo sur iOS.
4. Appuie sur **Sign In** pour explorer le prototype.

Dans PowerShell, utilise `npm.cmd ci` et `npm.cmd start` si l’exécution de `npm.ps1` est bloquée.

## Structure du projet

- [`App.tsx`](./App.tsx) — écran de connexion.
- [`src/app/`](./src/app/) — routes Accueil, Historique, Dashboard et Profil.
- [`src/components/`](./src/components/) — barre de navigation, graphiques, illustration du capteur et état du profil.

## Vérifier le code

```sh
npm run lint
npx tsc --noEmit
```
