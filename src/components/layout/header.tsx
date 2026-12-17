import { Link, useRouter } from "@tanstack/react-router";

import { useAuth } from "../../hooks/use-auth";
import { logout } from "../../server/functions/auth";
import { cn } from "../../lib/utils";

type HeaderProps = {
  variant?: "default" | "transparent";
};

export function Header({ variant = "default" }: HeaderProps) {
  const user = useAuth();
  const router = useRouter();
  const isTransparent = variant === "transparent";

  async function handleLogout() {
    await logout();
    await router.invalidate();
    await router.navigate({ to: "/" });
  }

  return (
    <header
      className={cn(
        "flex items-center justify-between w-full",
        isTransparent &&
          "absolute top-0 left-0 right-0 z-50 max-w-screen-2xl mx-auto p-6 md:p-10 lg:p-12",
      )}
    >
      <Link
        to="/"
        className="shrink-0 transition-opacity hover:opacity-90"
      >
        <img
          src={isTransparent ? "/coast-hero.svg" : "/coast-full.svg"}
          alt="JZ Vacation Stays"
          width={308}
          height={100}
          className={cn("h-auto", isTransparent && "drop-shadow-md", user?.role === "admin" ? "w-28 sm:w-48" : "w-44 sm:w-52")}
        />
      </Link>

      {user?.role === "admin" && (
        <div className="flex flex-wrap items-center justify-end gap-2 md:gap-6">
          <Link
            to="/admin"
            className={cn(
              "text-sm font-medium transition-colors duration-200",
              isTransparent
                ? "text-white/80 hover:text-white"
                : "text-stone-500 hover:text-stone-900",
            )}
          >
            Admin
          </Link>
          <Link
            to="/account"
            className="flex items-center gap-2 group"
          >
            <div
              className={cn(
                "w-8 h-8 rounded-full border shadow-sm flex items-center justify-center font-medium text-xs transition-colors duration-200",
                isTransparent
                  ? "bg-white/10 border-white/20 text-white group-hover:bg-white/20"
                  : "bg-white border-stone-200 text-stone-700 group-hover:border-stone-300",
              )}
            >
              {(user.name || user.email).slice(0, 2).toUpperCase()}
            </div>
          </Link>
          <button
            onClick={handleLogout}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
              isTransparent
                ? "bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20"
                : "bg-stone-200 hover:bg-stone-300 text-stone-900",
            )}
          >
            Log out
          </button>
        </div>
      )}
    </header>
  );
}
