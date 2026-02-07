import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "../../styles/layout/Layout.css";

export default function Layout({ children }) {
  return (
    <div className="layout">
      <Sidebar />

      <div className="layout-main">
        <Navbar />
        <div className="layout-content">{children}</div>
      </div>
    </div>
  );
}
