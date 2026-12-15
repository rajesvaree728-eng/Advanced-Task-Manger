import { ChartNoAxesColumn, CheckSquare, FolderKanban, Headset, LayoutDashboard, Settings } from "lucide-react";
import "./sidebar.css"
import { useState } from "react";
function Sidebar(){
      const [activeNav, setActiveNav] = useState("dashboard");

    return (
        <>
        <aside className="sidebar">
            <CheckSquare size={28}/>
            <div className="sidebar-logo">
                <h2>Task Flow</h2>
            </div>
            <nav className="sidebar-nav">
                <a href="#" className="nav-item active">
                    <LayoutDashboard size={19}/>
                </a>
                <a       href="#reports"
          className={`nav-item ${activeNav === "reports" ? "active" : ""}`}
          onClick={() => setActiveNav("reports")}
                 >
                    <FolderKanban size={19}/>
                    <span>Projects</span>
                </a>
                <a href="#reports" className="nav-item">
                    <ChartNoAxesColumn size={19}/>
                    <span>Reports</span>
                </a>
            </nav>
            <div className="sidebar-bottom">
                <a href="#" className="nav-item">
                    <Headset size={19}/>
                    <span>Support</span>
                </a>
                <a href="#" className="nav-item">
                    <Settings size={19}/>
                    <span>Settings</span>
                </a>
            </div>
        </aside>
        </>
    )
}
export default Sidebar;