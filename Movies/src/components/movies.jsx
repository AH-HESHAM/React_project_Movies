import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import Movie from "./movie";

const Movies = () => {
  const loaderData = useLoaderData();
  const [moviesData, setMoviesData] = useState(loaderData);

  const handleDelete = (deletedId) => {
    setMoviesData((prev) => prev.filter((m) => m.id !== deletedId));
  };

  return (
    <div className="container">
      <div className="movies-grid">
        {moviesData.map((movieData) => (
          <Movie
            {...movieData}
            key={movieData.id}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default Movies;