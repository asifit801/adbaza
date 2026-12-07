import { AuthForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <div className="shell">
      <div className="auth-panel">
        <h1 className="page-title" style={{ marginTop: 0 }}>
          Log in
        </h1>
        <p className="page-lead">Manage your Rawalpindi ads on Adbaza.</p>
        <AuthForm mode="login" />
      </div>
    </div>
  );
}
