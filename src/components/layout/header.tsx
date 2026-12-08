import { Link, useNavigate } from "@tanstack/react-router";

import { useAuth } from "../../hooks/use-auth";
import { logout } from "../../server/functions/auth";
import { cn } from "../../lib/utils";
import { PROPERTY_SLUGS } from "../../lib/constants";

type HeaderProps = {
  variant?: "default" | "transparent";
};

export function Header({ variant = "default" }: HeaderProps) {
  const user = useAuth();
  const navigate = useNavigate();
  const isTransparent = variant === "transparent";

  async function handleLogout() {
    await logout();
    navigate({ to: "/" });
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
        className={cn(
          "text-xl sm:text-2xl lg:text-3xl font-medium tracking-tighter uppercase drop-shadow-md hover:opacity-80 transition-opacity duration-300",
          isTransparent ? "text-white" : "text-stone-900 font-semibold",
        )}
      >
        JZ Vacation Stays
      </Link>

      <nav aria-label="Main navigation" className="hidden md:flex items-center space-x-6 lg:space-x-10">
        <Link
          to="/properties/$propertyId"
          params={{ propertyId: PROPERTY_SLUGS.THE_BLUE_OASIS }}
          className={cn(
            "text-sm font-medium transition-colors",
            isTransparent ? "text-white/90 hover:text-white" : "text-stone-600 hover:text-sky-700",
          )}
        >
          The home
        </Link>
        <Link
          to="/properties/$propertyId"
          params={{ propertyId: PROPERTY_SLUGS.THE_BLUE_OASIS }}
          hash="book-your-stay"
          className={cn(
            "text-sm font-medium transition-colors",
            isTransparent ? "text-white/90 hover:text-white" : "text-stone-600 hover:text-sky-700",
          )}
        >
          Book your stay
        </Link>
      </nav>

      <div className="flex items-center space-x-4 md:space-x-6">
        {user ? (
          <>
            {user.role === "admin" && (
              <Link
                to="/admin"
                className={cn(
                  "text-sm font-medium transition-colors duration-200 hidden md:block",
                  isTransparent
                    ? "text-white/80 hover:text-white"
                    : "text-stone-500 hover:text-stone-900",
                )}
              >
                Admin
              </Link>
            )}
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
          </>
        ) : (
          <Link
            to="/auth/login"
            className={cn(
              "px-4 py-2.5 md:px-7 md:py-3 rounded-full text-sm md:text-base font-medium transition-all duration-200 shadow-xl",
              isTransparent
                ? "bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20"
                : "bg-stone-900/90 hover:bg-stone-800 backdrop-blur-md text-white border border-transparent shadow-stone-900/10",
            )}
          >
            Log in
          </Link>
        )}
      </div>
    </header>
  );
}
