import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";

const GptMovieSuggestions = () => {
  const { movieResults } = useSelector((store) => store.gpt);
  if (!movieResults) return null;
  return (
    <div className="p-4 m-4 bg-black text-white bg-opacity-90">
      <div className="flex justify-evenly flex-wrap ">
        {movieResults.map((movie) => (
          <MovieCard
            key={movie.id}
            title={movie.title}
            posterPath={movie.poster_path}
          />
        ))}
      </div>
    </div>
  );
};
export default GptMovieSuggestions;
