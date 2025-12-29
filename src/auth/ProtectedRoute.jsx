import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getUser();
      const user = data?.user;

      // 🔒 NOT LOGGED IN
      if (!user) {
        setAuthorized(false);
        setLoading(false);
        return;
      }

      // 🔒 NOT ADMIN
      const role = user.app_metadata?.role;
      if (role !== "admin") {
        await supabase.auth.signOut();
        setAuthorized(false);
        setLoading(false);
        return;
      }

      // ✅ ADMIN
      setAuthorized(true);
      setLoading(false);
    };

    checkAuth();
  }, []);

  if (loading) {
    return <p>Checking authorization...</p>;
  }

  if (!authorized) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
