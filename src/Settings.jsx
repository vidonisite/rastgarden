import "./Settings.css";
import { useState } from "react";
import { useAuth } from "./context/AuthContext"
import { supabase } from "./lib/supabaseClient"

function Settings() {
    const [settingsView, setSettingsView] = useState("");
    const [previousView, setPreviousView] = useState(null);
    const [newMail, setNewMail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [newPassword2, setNewPassword2] = useState("");
    const [userError, setUserError] = useState("");
    const [animationDirection, setAnimationDirection] = useState("forward");

    const { user } = useAuth();

    function openView(view) {
        setAnimationDirection("forward")
        setPreviousView(settingsView);
        setSettingsView(view);
    }

    function goBack() {
        setAnimationDirection("backward")
        setPreviousView(settingsView);
        setSettingsView("");
    }

    async function updateUserInfo() {
        setUserError("");

        if (!newMail && !newPassword && !newPassword2) {
            setUserError("Du har inte fyllt i någon ny information.");
            return;
        }

        if (newPassword !== newPassword2) {
            setUserError("Lösenorden matchar inte.");
            return;
        }

        const updates = {};

        if (newMail) {
            updates.email = newMail;
        }

        if (newPassword) {
            updates.password = newPassword;
        }

        const { error } = await supabase.auth.updateUser(updates);

        if (error) {
            setUserError("Uppdateringen misslyckades: " + error.message);
        } else {
            setUserError("Uppdateringen lyckades!");
        }
    }

    function renderView(view) {
        if (view === "") {
            return (
                <>
                    <h1>Utanför Rastgården</h1>

                    <div className="settingsCard hundarCard" onClick={() => openView("hundar")}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="cardIcon">
                            <path d="M11.25 16.25h1.5L12 17z"/>
                            <path d="M16 14v.5"/>
                            <path d="M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309"/>
                            <path d="M8 14v.5"/>
                            <path d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/>
                        </svg>
                        <h3 className="cardHeader">Hundar</h3>
                    </div>

                    <div className="settingsCard kontoCard" onClick={() => openView("konto")}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="cardIcon">
                            <path d="M2 21a8 8 0 0 1 10.821-7.487"/>
                            <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>
                            <circle cx="10" cy="8" r="5"/>
                        </svg>
                        <h3 className="cardHeader">Konto</h3>
                    </div>

                    <div className="settingsLink" onClick={() => openView("notiser")}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bell preview-icon"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/></svg>
                        <p>Notiser</p>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="pil"><path d="m9 18 6-6-6-6"/></svg>
                    </div>

                    <div className="settingsLink" onClick={() => openView("info")}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-info preview-icon"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                        <p>Hjälp och info</p>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="pil"><path d="m9 18 6-6-6-6"/></svg>
                    </div>
                </>
            );
        }

        if (view === "hundar") {
            return (
                <>
                    <div className="settingsTitle">
                        <button onClick={goBack} className="back-button"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left preview-icon"><path d="m15 18-6-6 6-6" /></svg></button>
                        <h1>Hundar</h1>
                    </div>
                </>
            );
        }

        if (view === "konto") {
            return (
                <>
                    <div className="settingsTitle">
                        <button onClick={goBack} className="back-button"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left preview-icon"><path d="m15 18-6-6 6-6" /></svg></button>
                        <h1>Konto</h1>
                    </div>
                    <h3 className="userInfoHeader">Byt mejladress</h3>
                    <input className="userInput" type="email" placeholder="Mejladress" value={newMail} onChange={(event) => setNewMail(event.target.value)}/>
                    <h3 className="userInfoHeader">Byt lösenord</h3>
                    <input className="userInput" type="password" placeholder="Nytt lösenord" value={newPassword} onChange={(event) => setNewPassword(event.target.value)}/>
                    <input className="userInput" type="password" placeholder="Upprepa nytt lösenord" value={newPassword2} onChange={(event) => setNewPassword2(event.target.value)}/>
                    <button onClick={updateUserInfo}>Uppdatera information</button>
                    {userError && <p>{userError}</p>}
                    <button className="danger-button" onClick={() => supabase.auth.signOut()} >Logga ut</button>  
                </>
            );
        }

        if (view === "notiser") {
            return (
                <>
                    <div className="settingsTitle">
                        <button onClick={goBack} className="back-button"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left preview-icon"><path d="m15 18-6-6 6-6" /></svg></button>
                        <h1>Notiser</h1>
                    </div>
                </>
            );
        }

        if (view === "info") {
            return (
                <>
                    <div className="settingsTitle">
                        <button onClick={goBack} className="back-button"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left preview-icon"><path d="m15 18-6-6 6-6" /></svg></button>
                        <h1>Information</h1>
                    </div>
                </>
            );
        }

        return null;
    }

    function closePreviousView() {
        setPreviousView(null);
    }

    return (
        <div className="settingsViewport">

            {previousView !== null && (
                <div className="settingsPage settingsBehind">
                    {renderView(previousView)}
                </div>
            )}

            <div
                key={settingsView}
                className={`settingsPage ${previousView !== null ? (animationDirection === "forward" ? "settingsOverlay" : "settingsOverlayBack") : ""}`}
                onAnimationEnd={closePreviousView}
            >
                {renderView(settingsView)}
            </div>

        </div>
    );
}

export default Settings;