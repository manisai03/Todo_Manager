import '../TodoComponent/TodoApp.css'
import {AuthContext} from '../security/AuthContext'
import {useContext} from 'react'

function Footer(){
    
    const authContext=useContext(AuthContext)

    return(
        <footer className="footer">        
            <div className="container">
                your footer
            </div>
        </footer>

    )
}

export default Footer