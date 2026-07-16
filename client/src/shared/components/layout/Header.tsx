import { useAuthStore } from "../../../features/auth/store/useAuthStore";

export default function Header() {
  const auth = useAuthStore();

  return (
    <header className="py-4 bg-background-secondary shadow-md z-100">
      <div className="max-w-200 mx-auto flex justify-between">
        <div>
          <h2>Naam van pagina</h2>
        </div>
        <div>
          <span>John Doe</span>
          <span onClick={auth.logout}>Logout</span>
        </div>
      </div>
    </header>
  );
}
