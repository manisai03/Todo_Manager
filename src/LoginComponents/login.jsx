import { useState } from 'react';
import {useNavigate} from 'react-router-dom' 
import '../TodoComponent/TodoApp'
import {useAuth} from '../security/AuthContext'
function Login() {
    const [username, setUsername] = useState("in28minutes");
    const [userPassword, setPassword] = useState('');
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [showErrorMessage, setShowErrorMessage] = useState(false);
    const navigate=useNavigate();
    const authContext=useAuth()
    function handleChanger(event) {
        setUsername(event.target.value);
    }

    function handlePasswordChanger(event) {
        setPassword(event.target.value);
    }

    async function handleSubmit() {
        if (await authContext.login(username, userPassword)) {
            
            navigate(`/welcome/${username}`)
            
        } else {
            
            setShowErrorMessage(true);
        
        }
    }

    // function SuccessMessage() {
    //     if (showSuccessMessage) {
    //         return <div className='successMessage'>Authenticated Successfully</div>;
    //     }
    //     return null;
    // }

    // function ErrorMessage() {
    //     if (showErrorMessage) {
    //         return <div className='errorMessage'>Authentication Failed. Please check your credentials.</div>;
    //     }
    //     return null;
    // }

    return (
        <div className="hello" style={{textAlign:"center"}}>
            {/* <SuccessMessage />
            <ErrorMessage /> */}

            
            {showErrorMessage && <div className='errorMessage'>Authentication Failed. Please check your credentials.</div>}

            <div className="loginForm">
                <h1 >Time to Login!</h1>
                <div className='logers'>
                    <label>Username:</label>
                    <input type="text" value={username} onChange={handleChanger} />
                </div>
                <div>
                    <label>Password:</label>
                    <input type="password" value={userPassword} onChange={handlePasswordChanger} />
                </div>
                <div>
                    <button type="button" onClick={handleSubmit}>Login</button>
                </div>
            </div>
        </div>
    );
}

export default Login;
