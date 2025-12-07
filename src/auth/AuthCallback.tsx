import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { APP_ROUTES, AUTH_ROUTES } from "../routes/routes.route";

function AuthCallback() {
  const { handleCallback } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get("code");
    const state = searchParams.get("state");
    if (!code) {
      setError("Missing authorization code");
      return;
    }
    (async () => {
      try {
        await handleCallback(code, state);
        navigate(APP_ROUTES.HOME, { replace: true });
      } catch (err: any) {
        setError(err?.message || "Authentication failed");
      }
    })();
  }, [handleCallback, navigate, searchParams]);

  return (
    <div className="auth-card">
      <h1 className="auth-title">Completing sign-in</h1>
      <p>Finishing authentication with SyncNexa Identity...</p>
      {error ? <p className="auth-error">{error}</p> : null}
      {error ? (
        <button
          className="auth-submit"
          type="button"
          onClick={() => navigate(AUTH_ROUTES.LOGIN)}
        >
          Back to login
        </button>
      ) : null}
    </div>
  );
}

export default AuthCallback;
