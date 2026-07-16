import { useAuthStore } from "../store/useAuthStore";
import { Navigate } from "react-router";
import LoginForm from "../components/forms/LoginForm";

export default function Login() {
  const auth = useAuthStore();

  if (auth.isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className="h-screen flex justify-center items-center">
      <LoginForm />
    </div>
  );
}
