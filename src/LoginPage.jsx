import { supabase } from './lib/supabaseClient';
import { useState } from 'react';

function LoginPage() {
    const [mail, setMail] = useState("")
    const [password, setPassword] = useState("")

    const [errorMessage, setErrorMessage] = useState("")

    const [isSignUp, setSignUp] = useState(true)

    const user = {
        email: mail,
        password: password,
    };

    async function handleLogin(event) {
        event.preventDefault()
        
        try {
            const { data, error } = await supabase.auth.signInWithPassword(user);
            if (error) {
                setErrorMessage(error.message)
            }
        } catch (error) {
            console.log(error)
        }
    }

    async function handleSignUp(event) {
        event.preventDefault()
        
        try {
            const { data, error } = await supabase.auth.signUp(user);
            if (error) {
                setErrorMessage(error.message)
            }
        } catch (error) {
            console.log(error)
        }
    }

    function switchForm() {
        setErrorMessage("")
        setSignUp(isSignUp ? false : true)
    }

    return (
        <>
            <h1>Välkommen till Rastgården!</h1>
            {!isSignUp &&
                <form className="loginForm" onSubmit={handleLogin}>
                    <input type="email" placeholder="Din mejladress" required value={mail} onChange={(event) => setMail(event.target.value)}/>
                    <input type="password" placeholder="Ditt lösenord" required value={password} onChange={(event) => setPassword(event.target.value)}/>
                    <button type="submit">Logga in</button>
                </form>
            }

            {isSignUp &&
                <form className="signUpForm" onSubmit={handleSignUp}>
                    <input type="email" placeholder="Din mejladress" required value={mail} onChange={(event) => setMail(event.target.value)}/>
                    <input type="password" placeholder="Skapa ett lösenord" required value={password} onChange={(event) => setPassword(event.target.value)}/>
                    <button type="submit">Skapa konto och öppna Rastgården</button>
                </form>
            }

            {errorMessage && (
                <p>{errorMessage}</p>
            )}

            <button onClick={switchForm}>{isSignUp ? "Logga in istället" : "Skapa ett nytt konto istället"}</button>
        </>
    )
}

export default LoginPage;