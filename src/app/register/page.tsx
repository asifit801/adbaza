import { AuthForm } from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <div className="shell">
      <div className="auth-panel">
        <h1 className="page-title" style={{ marginTop: 0 }}>
          Create account
        </h1>
        <p className="page-lead">Post free ads in minutes. No fees for basic listings.</p>
        <AuthForm mode="register" />
      </div>
    </div>
  );
}
