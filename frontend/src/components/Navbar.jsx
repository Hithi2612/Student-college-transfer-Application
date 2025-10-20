import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="bg-white shadow-sm border-b border-neutral-200 fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <Link to="/" className="text-xl font-semibold text-neutral-800">
          🎓 Student TC Portal
        </Link>

        <div className="space-x-3">
          {pathname !== "/login" && (
            <Link to="/login">
              <Button variant="outline">Login</Button>
            </Link>
          )}
          {pathname !== "/register" && (
            <Link to="/register">
              <Button>Sign Up</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}