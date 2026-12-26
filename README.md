# 🎬 CineVault – Movie Watchlist Manager

CineVault is a modern and elegant Movie Watchlist Manager built using React.js. It allows users to organize their favourite movies, track watched movies, and manage their personal movie collection.

## ✨ Features

- Add new movies with title, genre, rating and release year.
- View a collection of Tamil and international movies.
- Mark movies as watched or pending.
- Delete movies from the collection.
- Search movies by title.
- Filter movies by genre and watch status.
- Dynamic dashboard statistics.
- Responsive and attractive user interface.

## 🛠️ Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite

## ⚛️ React Concepts Implemented

### 1. useReducer

The useReducer Hook manages the movie collection state.

It handles three main actions:

- ADD_MOVIE – Adds a new movie.
- DELETE_MOVIE – Removes a movie.
- TOGGLE_WATCHED – Changes the movie's watched status.

### 2. useMemo

The useMemo Hook optimizes calculations by avoiding unnecessary recalculations.

It is used for:

- Calculating total movies.
- Counting watched movies.
- Counting pending movies.
- Filtering movies based on search and selection criteria.

### 3. Custom Hook – useMovies()

A custom React Hook named useMovies() is created to organize and reuse movie management logic.

It provides:

- Movie collection.
- Dashboard statistics.
- Add movie function.
- Delete movie function.
- Toggle watched function.

## 📁 Project Structure

```text
week4-task2-movie-watchlist/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Dashboard.jsx
│   │   ├── MovieCard.jsx
│   │   └── MovieForm.jsx
│   │
│   ├── hooks/
│   │   └── useMovies.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## 🚀 Installation and Setup

1. Clone the repository.

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

2. Navigate to the project folder.

```bash
cd week4-task2-movie-watchlist
```

3. Install dependencies.

```bash
npm install
```

4. Start the development server.

```bash
npm run dev
```

5. Open the localhost URL in your browser.

## 🎨 Design

CineVault uses a luxury cinema-inspired colour palette:

- Warm Ivory
- Burgundy
- Muted Gold
- White

The application includes responsive layouts, smooth hover effects and elegant movie cards.

## 👩‍💻 Developer

**Bhavadharani**

Frontend Development Intern

## 🎯 Project Goal

To understand and implement React Hooks, including useReducer, useMemo and custom Hooks, by developing a practical Movie Watchlist Manager.