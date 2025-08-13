# My Company - Application de Gestion d'Entreprise

Une application web moderne de gestion d'entreprise construite avec Next.js 15, TypeScript, Prisma et Tailwind CSS.

## 🚀 Fonctionnalités

- **Authentification sécurisée** : Inscription, connexion et déconnexion avec hachage des mots de passe
- **Gestion des clients** : CRUD complet (Créer, Lire, Modifier, Supprimer)
- **Dashboard** : Interface utilisateur intuitive pour la gestion des données
- **Interface responsive** : Design adaptatif pour tous les appareils
- **Sécurité** : Middleware de protection des routes privées

## 🛠️ Technologies utilisées

- **Frontend** : Next.js 15 (App Router), React 19, TypeScript
- **Styling** : Tailwind CSS v4
- **Base de données** : SQLite avec Prisma ORM
- **Authentification** : Sessions avec cookies sécurisés
- **Chiffrement** : bcryptjs pour le hachage des mots de passe

## 📋 Prérequis

- Node.js 18+
- npm, yarn, pnpm ou bun

## 🚀 Installation

1. **Cloner le projet**

```bash
git clone <votre-repo>
cd my-company
```

2. **Installer les dépendances**

```bash
npm install
# ou
pnpm install
# ou
yarn install
```

3. **Configurer la base de données**

```bash
# Créer le fichier .env avec la configuration de base de données
echo "DATABASE_URL=\"file:./dev.db\"" > .env

# Générer le client Prisma
npx prisma generate

# Appliquer les migrations
npx prisma migrate dev
```

4. **Créer un utilisateur administrateur (optionnel)**

```bash
node create-admin.js
```

## 🏃‍♂️ Démarrage

```bash
npm run dev
# ou
pnpm dev
# ou
yarn dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du projet

```text
src/
├── app/
│   ├── auth-actions.ts          # Actions d'authentification
│   ├── form-actions.ts          # Actions de formulaires
│   ├── middleware.ts            # Middleware de protection
│   ├── layout.tsx               # Layout principal
│   ├── page.tsx                 # Page d'accueil
│   ├── signin/                  # Page de connexion
│   ├── signup/                  # Page d'inscription
│   ├── dashboard/               # Dashboard principal
│   ├── clients/                 # Gestion des clients
│   ├── components/              # Composants réutilisables
│   └── lib/                     # Utilitaires et configuration
prisma/
├── schema.prisma                # Schéma de base de données
└── migrations/                  # Migrations de base de données
```

## 🔐 Authentification

L'application utilise un système d'authentification basé sur les sessions :

- **Inscription** : `/signup` - Créer un nouveau compte
- **Connexion** : `/signin` - Se connecter avec email/mot de passe
- **Protection** : Middleware automatique pour les routes privées

## 👥 Gestion des clients

- **Liste des clients** : Affichage de tous les clients avec pagination
- **Ajouter un client** : Formulaire de création avec validation
- **Modifier un client** : Édition en ligne des informations
- **Supprimer un client** : Suppression avec confirmation

## 📊 Base de données

Le projet utilise SQLite avec Prisma comme ORM :

### Modèles

#### User

- `id` : Identifiant unique
- `email` : Email (unique)
- `password` : Mot de passe haché
- `name` : Nom complet
- `createdAt` : Date de création

#### Client

- `id` : Identifiant unique
- `name` : Nom du client
- `email` : Email (unique)
- `phone` : Téléphone (optionnel)
- `createdAt` : Date de création

## 🔧 Scripts disponibles

- `npm run dev` : Démarre le serveur de développement
- `npm run build` : Compile l'application pour la production
- `npm run start` : Démarre le serveur de production
- `npm run lint` : Vérifie le code avec ESLint

## 🔧 Configuration Prisma

```bash
# Voir la base de données
npx prisma studio

# Réinitialiser la base de données
npx prisma migrate reset

# Créer une nouvelle migration
npx prisma migrate dev --name your-migration-name
```

## 🚀 Déploiement

### Vercel (Recommandé)

1. Connectez votre repository GitHub à Vercel
1. Configurez les variables d'environnement
1. Déployez automatiquement

### Variables d'environnement

```env
DATABASE_URL="file:./dev.db"
# Pour la production, utilisez une base de données PostgreSQL
```

## 🤝 Contribution

1. Fork le projet
1. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
1. Commitez vos changements (`git commit -m 'Add some AmazingFeature'`)
1. Push vers la branche (`git push origin feature/AmazingFeature`)
1. Ouvrez une Pull Request

## 📝 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou problème, veuillez ouvrir une issue sur GitHub.

---

Développé avec ❤️ en utilisant Next.js et TypeScript
