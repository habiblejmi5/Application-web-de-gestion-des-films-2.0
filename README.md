# MBC 2 Pro Max

Application web de gestion des films - Mini-projet React.js - GLSI 2 (2026-2027)

## Membres du groupe

- Habib Lejmi
- Salem Kaisget

## Technologies utilisées

- HTML5 et CSS3
- JavaScript
- React.js
- Vite
- React Router
- Context API
- Fetch API
- Git et GitHub

## Fonctionnalités

- Consulter la liste des films
- Rechercher un film par son titre
- Filtrer les films par genre
- Consulter les détails d'un film
- Ajouter, modifier et supprimer un film
- Validation des formulaires d'ajout et de modification
- Bonus : films favoris (conservés dans le localStorage)

## Pages

| Page              | Adresse               |
| ----------------- | --------------------- |
| Accueil           | `/`                   |
| Liste des films   | `/films`              |
| Détails d'un film | `/films/:id`          |
| Ajouter un film   | `/films/ajouter`      |
| Modifier un film  | `/films/modifier/:id` |
| Mes favoris       | `/favoris`            |
| Page 404          | `*`                   |

## Lancement

### 1. Lancer l'API REST

Dans un premier terminal :

```bash
git clone https://github.com/sirineelayeb/api-films.git
cd api-films
npm install
npm start
```

L'API est accessible à l'adresse : http://localhost:3000/movies

### 2. Lancer l'application

Dans un deuxième terminal, dans le dossier du projet :

```bash
npm install
npm run dev
```

L'application est accessible à l'adresse : http://localhost:5173

## Organisation du projet

```
src/
  assets/       logo
  components/   Header, Navbar, Footer, FilmCard, FilmForm, BoutonFavori
  context/      FilmContext, FilmProvider, FavorisContext, FavorisProvider
  data/         liste des genres
  pages/        Home, Films, DetailFilm, AjouterFilm, ModifierFilm, Favoris, NotFound
  services/     filmService (appels à l'API REST)
```
