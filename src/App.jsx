import React, { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import MovieCard from "./components/MovieCard";
import MovieDetailsModal from "./components/MovieDetailsModal";
import moviesData from "./data/movies.json";
import { Clapperboard } from "lucide-react";
import { loadRatings, saveRatings } from "./utils/storage";

export default function App() {
  // source movies (mock). Could be replaced by fetch from public API.
  const [movies, setMovies] = useState(moviesData);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [selected, setSelected] = useState(null);
  const [ratings, setRatings] = useState({}); // { movieId: rating }
  const [avgOverrides, setAvgOverrides] = useState({}); // store avg from user inputs aggregated

  useEffect(() => {
    setRatings(loadRatings());
  }, []);

  useEffect(() => {
    saveRatings(ratings);
    // update avgOverrides so UI shows updated average (simple average: mock avg + user if present)
    const agg = {};
    Object.keys(ratings).forEach((id) => {
      const mid = parseInt(id);
      const user = ratings[id];
      const movie = movies.find((m) => m.id === mid);
      if (movie) {
        // combine movie.avg (mock) and user rating equally
        const combined = ((movie.avgRating || 0) + Number(user)) / 2;
        agg[id] = Number(combined.toFixed(1));
      }
    });
    setAvgOverrides(agg);
  }, [ratings, movies]);

  const allGenres = useMemo(() => {
    const set = new Set();
    movies.forEach((m) => m.genres.forEach((g) => set.add(g)));
    return ["", "All", ...Array.from(set).sort()];
  }, [movies]);

  const allYears = useMemo(() => {
    const set = new Set();
    movies.forEach((m) => m.year && set.add(m.year));
    return ["", "All", ...Array.from(set).sort((a, b) => b - a)];
  }, [movies]);

  const filtered = useMemo(() => {
    return movies.filter((m) => {
      if (query && !m.title.toLowerCase().includes(query.toLowerCase()))
        return false;
      if (genre && genre !== "All" && m.genres.indexOf(genre) === -1)
        return false;
      if (year && year !== "All" && String(m.year) !== String(year))
        return false;
      const display = ratings[m.id]
        ? Number(ratings[m.id])
        : avgOverrides[m.id] ?? m.avgRating ?? 0;
      if (display < minRating) return false;
      return true;
    });
  }, [movies, query, genre, year, minRating, ratings, avgOverrides]);

  const handleRate = (id, value) => {
    setRatings((r) => ({ ...r, [id]: value }));
  };

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-2xl font-bold">
            <Clapperboard className="w-7 h-7 text-indigo-600" />
            Movie Review
          </h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <section className="bg-white p-4 rounded-2xl shadow">
          <div className="grid gap-3 md:grid-cols-4">
            <div className="md:col-span-2">
              <SearchBar
                value={query}
                onChange={setQuery}
                placeholder="Search movies by title..."
              />
            </div>
            <div>
              <Filters
                genres={allGenres}
                years={allYears}
                onGenre={setGenre}
                onYear={setYear}
                onMinRating={setMinRating}
              />
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">
              Results{" "}
              <span className="text-sm text-slate-500">
                ({filtered.length})
              </span>
            </h2>
            <div className="flex items-center gap-2">
              <button
                className="px-3 py-1 rounded-full border bg-white"
                onClick={() => {
                  setQuery("");
                  setGenre("");
                  setYear("");
                  setMinRating(0);
                }}
              >
                Reset
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center">
              No results found
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filtered.map((m) => (
                <MovieCard
                  key={m.id}
                  movie={m}
                  onOpen={() => setSelected(m)}
                  userRating={ratings[m.id]}
                  avgOverride={avgOverrides[m.id]}
                  onRate={handleRate}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {selected && (
        <MovieDetailsModal
          movie={selected}
          onClose={() => setSelected(null)}
          userRating={ratings[selected.id]}
          onRate={handleRate}
          avgOverride={avgOverrides[selected.id]}
        />
      )}
    </div>
  );
}
