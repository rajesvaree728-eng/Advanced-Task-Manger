import { Bell, Search } from "lucide-react"
import "./header.css"
const Header=()=>{
    return(
        <header className="dashboard-header">
            <div className="header-left">
                <h2>Task Flow</h2>
                <p>Welcom back ! Here's your Tasks overview.</p>
            </div>
            <div className="header-right">
                <div className="header-search">
                    <Search size={18}/>
                    <input type="text" placeholder="Search..."/>
                </div>
                <button className="notification-btn" aria-label="Notifications">
                    <Bell size={20}/>
                </button>
                <div className="header-profile">
                    <div className="profile-avatar">RJ</div>
                    <div>
                        <h4>RJ</h4>
                        <span>Personal Account</span>
                    </div>
                </div>
            </div>
        </header>
    )
}
export default  Header;