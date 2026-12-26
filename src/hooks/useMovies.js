import { useReducer, useMemo } from "react";

const initialMovies = [
  {
    id: 1,
    title: "Vikram",
    genre: "Action",
    rating: 8.3,
    year: 2022,
    watched: false,
  },
  {
    id: 2,
    title: "Maharaja",
    genre: "Thriller",
    rating: 8.3,
    year: 2024,
    watched: true,
  },
  {
    id: 3,
    title: "96",
    genre: "Romance",
    rating: 8.4,
    year: 2018,
    watched: true,
  },
  {
    id: 4,
    title: "Kaithi",
    genre: "Action",
    rating: 8.4,
    year: 2019,
    watched: false,
  },
  {
    id: 5,
    title: "Soorarai Pottru",
    genre: "Drama",
    rating: 8.6,
    year: 2020,
    watched: true,
  },
  {
    id: 6,
    title: "Thuppakki",
    genre: "Action",
    rating: 8.1,
    year: 2012,
    watched: false,
  },
  {
    id: 7,
    title: "Vaaranam Aayiram",
    genre: "Romance",
    rating: 8.2,
    year: 2008,
    watched: true,
  },
  {
    id: 8,
    title: "Mersal",
    genre: "Action",
    rating: 7.3,
    year: 2017,
    watched: false,
  },
  {
    id: 9,
    title: "Thani Oruvan",
    genre: "Thriller",
    rating: 8.4,
    year: 2015,
    watched: false,
  },
  {
    id: 10,
    title: "Asuran",
    genre: "Drama",
    rating: 8.4,
    year: 2019,
    watched: true,
  },
  {
    id: 11,
    title: "Leo",
    genre: "Action",
    rating: 7.2,
    year: 2023,
    watched: false,
  },
  {
    id: 12,
    title: "Ponniyin Selvan: Part I",
    genre: "Drama",
    rating: 7.6,
    year: 2022,
    watched: false,
  },
];

function movieReducer(state, action) {
  switch (action.type) {
    case "ADD_MOVIE":
      return [...state, action.payload];

    case "DELETE_MOVIE":
      return state.filter((movie) => movie.id !== action.payload);

    case "TOGGLE_WATCHED":
      return state.map((movie) =>
        movie.id === action.payload
          ? { ...movie, watched: !movie.watched }
          : movie
      );

    default:
      return state;
  }
}

export default function useMovies() {
  const [movies, dispatch] = useReducer(movieReducer, initialMovies);

  const addMovie = (movie) => {
    dispatch({
      type: "ADD_MOVIE",
      payload: {
        ...movie,
        id: Date.now(),
        watched: false,
      },
    });
  };

  const deleteMovie = (id) => {
    dispatch({
      type: "DELETE_MOVIE",
      payload: id,
    });
  };

  const toggleWatched = (id) => {
    dispatch({
      type: "TOGGLE_WATCHED",
      payload: id,
    });
  };

  const stats = useMemo(() => {
    const watched = movies.filter((movie) => movie.watched).length;

    return {
      total: movies.length,
      watched,
      pending: movies.length - watched,
    };
  }, [movies]);

  return {
    movies,
    stats,
    addMovie,
    deleteMovie,
    toggleWatched,
  };
}