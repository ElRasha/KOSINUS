
import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";
import type { UserRole } from "../types/user";

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({
  allowedRoles,
}: ProtectedRouteProps) {
  const status = useAuthStore((state) => state.status);
  const profile = useAuthStore((state) => state.profile);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Memeriksa sesi pengguna...
      </div>
    );
  }

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  if (status === "profile-missing") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Akun belum memiliki profil Kosinus.
        Hubungi administrator.
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Gagal memuat profil pengguna.
      </div>
    );
  }

  if (!profile) {
    return <Navigate to="/login" replace />;
  }

  const isAdmin = profile.role === "admin";

  if (
    !isAdmin &&
    allowedRoles &&
    !allowedRoles.includes(profile.role)
  ) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Kamu tidak memiliki izin untuk mengakses halaman ini.
      </div>
    );
  }

  return <Outlet />;
}
