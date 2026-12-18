import "./BottomNav.css"
import { House, Settings } from 'lucide-react';

function BottomNav({activeTab, setActiveTab}) {
    return (
        <div className="bottomNav">
            <div className={activeTab === "home" ? "slider-home" : "slider-settings"}></div>
            <div onClick={() => setActiveTab("home")} className={`navItem ${activeTab === "home" ? "active" : ""}`}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house preview-icon"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></div>
            <div onClick={() => setActiveTab("settings")} className={`navItem ${activeTab === "settings" ? "active" : ""}`}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-list preview-icon"><path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/></svg></div>
        </div>
    )
}

export default BottomNav;