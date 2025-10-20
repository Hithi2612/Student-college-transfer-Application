import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || "Login failed");

      login(data.user, data.token);
      alert(`Welcome ${data.user.name}`);
      window.location.href = data.user.role === "admin" ? "/admin" : "/student";
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-100">
      <Card className="w-[400px] shadow-md border border-neutral-200">
        <CardContent className="p-8 space-y-6">
          <h2 className="text-2xl font-semibold text-center text-neutral-800">
            Student TC Portal
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <p className="text-sm text-red-600 text-center">{error}</p>
            )}
            <Button className="w-full" type="submit">
              Login
            </Button>
          </form>
          <p className="text-sm text-center text-neutral-500">
            Don’t have an account?{" "}
            <a href="/register" className="text-neutral-800 font-medium hover:underline">
              Register
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;