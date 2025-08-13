import { apiClient } from "./ApiClient"

export function retrieveHelloWorldBeanName(username){

     return apiClient.get(`/hello-world/${username}`,{
                headers: {
                    Authorization: 'Basic aW4yOG1pbnV0ZXM6ZHVtbXk='
                }
    })
}

export function executeBasicAuthenticationService(token) { 
    return apiClient.get(`/basicauth`,{
            headers: {
                Authorization: token
            }
        })
    }


// const retrieveHelloWorldBean
//                         = () => axios.get("")

