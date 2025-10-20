import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-200 flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-4">
        Simplify Your Transfer Certificate Application
      </h1>

      <p className="text-neutral-600 max-w-2xl mb-8 text-lg">
        Apply for your college transfer certificate (TC) online with ease.
        Upload documents, track your application status, and stay informed —
        all in one platform.
      </p>

      <div className="space-x-4">
        <Link to="/login">
          <Button>Get Started</Button>
        </Link>
        <Link to="/register">
          <Button variant="outline">Create Account</Button>
        </Link>
      </div>

      <footer className="absolute bottom-4 text-neutral-500 text-sm">
        © {new Date().getFullYear()} Presidency University TC Portal
      </footer>
    </div>
  );
}