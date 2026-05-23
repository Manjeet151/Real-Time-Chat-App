import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, Settings, User } from "lucide-react";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header
      className="
        fixed top-0 z-40 w-full
        border-b border-base-300
        bg-base-100/95
        backdrop-blur-lg
      "
    >
      <div className="mx-auto px-4 sm:px-6 h-16">
        <div className="flex items-center justify-between h-full">
          
          {/* LOGO */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-80 transition-all"
          >
            <div className="size-10 rounded-xl bg-primary text-primary-content flex items-center justify-center shadow-sm">
              <MessageSquare className="w-5 h-5" />
            </div>

            <div className="flex flex-col leading-none">
              <h1 className="text-2xl font-extrabold tracking-tight">
                SyncChat
              </h1>

              <span className="text-[11px] text-base-content/60 hidden sm:block">
                Find and Connect
              </span>
            </div>
          </Link>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/settings"
              className="
                btn btn-sm
                border border-base-300
                bg-base-100
                hover:bg-base-200
                rounded-lg
                gap-2
                normal-case
              "
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </Link>

            {authUser && (
              <>
                <Link
                  to="/profile"
                  className="
                    btn btn-sm
                    border border-base-300
                    bg-base-100
                    hover:bg-base-200
                    rounded-lg
                    gap-2
                    normal-case
                  "
                >
                  <User className="size-4" />

                  <span className="hidden md:inline">
                    {authUser.fullName?.split(" ")[0] || "Profile"}
                  </span>
                </Link>

                <button
                  onClick={logout}
                  className="
                    btn btn-sm
                    border border-base-300
                    bg-base-100
                    hover:bg-error hover:text-error-content
                    rounded-lg
                    gap-2
                    normal-case
                  "
                >
                  <LogOut className="size-4" />

                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;