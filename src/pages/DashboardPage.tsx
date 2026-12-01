
import { useNavigate } from "react-router-dom";
import { logout } from "../services/authService";
import { useAuthStore } from "../stores/authStore";

export default function DashboardPage() {
  const navigate = useNavigate();

  const profile = useAuthStore((state) => state.profile);

  async function handleLogout() {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">
            Kosinus
          </h1>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700"
          >
            Logout
          </button>
        </header>

        <section className="mt-12 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-semibold">
            Welcome, {profile?.name}!
          </h2>

          <p className="mt-2 text-slate-400">
            You are logged in as: {profile?.role}
          </p>

          <p className="mt-6 text-green-400">
            Authentication successful.
          </p>
        </section>
      </div>
    </main>
  );
}
