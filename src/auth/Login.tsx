import { useAuth } from "../hooks/useAuth";

function Login() {
  const { beginLogin, authLoading, error } = useAuth();

  return (
    <div className="auth-card">
      <h1 className="auth-title">Continue with SyncNexa Identity</h1>
      <p>
        We’ll redirect you to the identity service to sign in and grant access.
      </p>
      {error ? <p className="auth-error">{error}</p> : null}
      <button
        className="auth-submit"
        type="button"
        onClick={beginLogin}
        disabled={authLoading}
      >
        {authLoading ? "Redirecting..." : "Continue"}
      </button>
    </div>
  );
}

export default Login;
