import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
// import LevelsPage from "../components/Levels/LevelsPage";
import "./AppLayout.css";

const AppLayout: React.FC = () => {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <aside className="app-sidebar">
        <h2 className="app-logo">Odunade</h2>

        <nav className="app-nav">
          <NavLink to="/dashboard" end>Dashboard</NavLink>
          <NavLink to="/dashboard/levels">Levels</NavLink>
          <NavLink to="/dashboard/profile">Profile</NavLink>
          <NavLink to="/dashboard/wallet">Wallet</NavLink>
          <NavLink to="/dashboard/subscription">Subscription</NavLink>
          <NavLink to="/dashboard/loan">Loan</NavLink>
          <NavLink to="/dashboard/chat">Live Chat</NavLink>
        </nav>


        <button className="app-logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* MAIN */}
      <main className="app-main">
        <header className="app-header">
          <span>Welcome, {user!.name}</span>
        </header>

        <section className="app-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default AppLayout;
