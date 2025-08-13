import {useParams, Link} from 'react-router-dom'
import {useState} from 'react'
import {retrieveHelloWorldBeanName} from '../TodoComponent/api/HelloWorldApiService'

function Welcome(){

    const {username}=useParams()
    //console.log(username)
    const [message, setMessage]=useState(null)
    function callHello(){
        console.log("Calls")
        // axios.get('http://localhost:8081/hello-world')
        //     .then(
        //         (response) => successfulResponse(response)
        //     )
        //     .catch(
        //         (error) => errorResponse(error)
        //     )
        //     .finally(() => console.log('clean up!'))

        // retrieveHelloWorldBean()
        //     .then(
        //         (response) => successfulResponse(response)
        //     )
        //     .catch(
        //         (error) => errorResponse(error)
        //     )
        //     .finally(() => console.log('clean up!'))


        retrieveHelloWorldBeanName('Mani')
            .then(
                (response) => successfulResponse(response)
            )
            .catch(
                (error) => errorResponse(error)
            )
            .finally(() => console.log('clean up!'))
    }


    function successfulResponse(response){
        console.log(response)
        setMessage(response.data.message)
    }

    function errorResponse(error){
        console.log(error)
    }

    return (
        <div style={{textAlign:"center"}}> 
            <h1>Welcome {username}!</h1>
            <div>
                Mange your todos. <Link to="/todos">Here</Link>
            </div>
            <div>
                <button className='btn btn-success' onClick={callHello}>Call Hello World REST API</button>
            </div>
          <div className='text-info'>{message}</div>
        </div>
    )
}

export default Welcome