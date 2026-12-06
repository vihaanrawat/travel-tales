import { Link, Outlet } from "react-router";
import { useAuth } from "../context/useAuth.js";
import { Button } from "@/components/ui/button";

export default function Layout() {
  const { user, loading, logout } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="font-display text-2xl font-semibold">
            Travel Tales
          </Link>

          <nav className="flex flex-wrap items-center gap-3">
            {!loading &&
              (user ? (
                <>
                  <Button asChild>
                    <Link to="/stories/new">Write a story</Link>
                  </Button>
                  <span className="text-sm text-muted-foreground">{user.name}</span>
                  <Button variant="outline" onClick={logout}>
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild variant="ghost">
                    <Link to="/login">Log in</Link>
                  </Button>
                  <Button asChild>
                    <Link to="/register">Sign up</Link>
                  </Button>
                </>
              ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}