import {createContext,useContext, useState} from 'react'
import {executeBasicAuthenticationService} from '../TodoComponent/api/HelloWorldApiService'
import { apiClient } from '../TodoComponent/api/ApiClient'


//1.Create context
export const AuthContext= createContext()

export const useAuth = () => useContext(AuthContext)
//2. Share the created context with other components
function AuthProvider({children}){

    //3. Put some state in the context
    const [isAuthenticated, setAuthenticated]=useState(false)

    const [username, setUsername] = useState(null)

    const [Token, setToken]=useState(null)
    // setInterval(
    //     () => setNumber(number+1), 10000
    // )

    // function login(username, userPassword){
    //     if (username === "in28minutes" && userPassword === "dummy") {
    //         setAuthenticated(true)
    //         setUsername(username)
    //         return true
    //     } else {
    //         setAuthenticated(false)
    //         return false
    //     }
    // }

    async function login(username, userPassword){

        const baToken='Basic '+ window.btoa( username + ":" + userPassword )
        try{
            const response=await executeBasicAuthenticationService(baToken)
        
            if (response.status==200) {
                setAuthenticated(true)
                setUsername(username)
                setToken(baToken)

                apiClient.interceptors.request.use(
                    (config) =>{
                        console.log('interceptors')
                        config.headers.Authorization= baToken
                        return config
                    }
                )

                return true
            }else{
                logout()
                return false
            }
        }
        catch(error){
            logout()
            return false
        }
    }

    function logout(){
        setAuthenticated(false)
        setToken(null)
        setUsername(null)
    }

    return(
        <AuthContext.Provider value={{ isAuthenticated, login, logout, username, Token}}>
            {children}
        </AuthContext.Provider>
    )
}
export default AuthProvider