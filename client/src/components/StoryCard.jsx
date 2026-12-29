import { Link } from "react-router";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const COVERS = [
  "linear-gradient(160deg,#9DB59A,#4F6B52 60%,#2E3E31)",
  "linear-gradient(160deg,#6F86B3,#2F3F6B 60%,#161C36)",
  "linear-gradient(160deg,#F0B87A,#C0622F 60%,#6B2E1A)",
  "linear-gradient(160deg,#C9B28A,#8A6B3F 60%,#4A3820)",
  "linear-gradient(160deg,#8FB8B5,#2F6F6B 60%,#16393A)",
];

function coverFor(id) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return COVERS[hash % COVERS.length];
}

function readingTime(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function StoryCard({ story }) {
  const place = story.country ? `${story.destination}, ${story.country}` : story.destination;

  return (
    <Link
      to={`/stories/${story._id}`}
      className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <Card className="h-full gap-0 overflow-hidden py-0 transition-shadow group-hover:shadow-md">
        <div className="h-48" style={{ background: coverFor(story._id) }} aria-hidden="true" />
        <CardContent className="space-y-3 p-5">
          <Badge variant="secondary" className="gap-1">
            <MapPin />
            {place}
          </Badge>
          <h3 className="font-display text-xl font-medium leading-snug">{story.title}</h3>
          <p className="line-clamp-3 text-sm text-muted-foreground">
            {story.content.slice(0, 200)}
          </p>
          <p className="text-sm text-muted-foreground">
            {story.author?.name} · {formatDate(story.createdAt)} · {readingTime(story.content)} min read
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}

export function StoryCardSkeleton() {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <Skeleton className="h-48 rounded-none" />
      <CardContent className="space-y-3 p-5">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-6 w-4/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </CardContent>
    </Card>
  );
}