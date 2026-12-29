import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import StoryCard, { StoryCardSkeleton } from "../components/StoryCard.jsx";

export default function Home() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    api("/stories?limit=12")
      .then((result) => {
        if (!ignore) setData(result);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <>
      <section className="mb-10">
        <h1 className="max-w-2xl font-display text-4xl font-medium leading-tight md:text-5xl">
          Every trip has a story worth reading
        </h1>
        <p className="mt-3 max-w-xl text-lg text-muted-foreground">
          Real journeys from real travellers. Find your next destination in someone else's words.
        </p>
      </section>

      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}

      {!error && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {!data &&
            Array.from({ length: 6 }, (_, i) => <StoryCardSkeleton key={i} />)}

          {data?.stories.map((story) => (
            <StoryCard key={story._id} story={story} />
          ))}
        </div>
      )}

      {data && data.stories.length === 0 && (
        <p className="text-muted-foreground">No stories yet. Be the first to write one.</p>
      )}
    </>
  );
}