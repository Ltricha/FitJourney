export default function Header() {
  return (
    <header className="py-4 bg-background-secondary shadow-md z-100">
      <div className="max-w-200 mx-auto flex justify-between">
        <div>
          <h2>Naam van pagina</h2>
        </div>
        <div>
          <span>John Doe</span>
          <span>Logout</span>
        </div>
      </div>
    </header>
  );
}
