import { Link } from "react-router";

export default function Sidebar() {
  return (
    <aside className="bg-primary text-white row-span-3 shadow-md p-4">
      <h2 className="mb-12">Fitjourney</h2>

      <nav className="">
        <ul className="flex flex-col gap-15 font-semibold">
          <li>
            <Link to="/">Dashboard</Link>
          </li>
          <li>
            <Link to="/report">Report</Link>
          </li>
          <li>
            <Link to="/progress">Progress</Link>
          </li>
          <li>
            <Link to="/goals">Goals</Link>
          </li>
          <li>
            <Link to="/recipes">Recipes</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
