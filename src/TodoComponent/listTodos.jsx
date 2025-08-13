import '../TodoComponent/TodoApp'
import {useState, useEffect} from 'react'
import {retrieveTodo, deleteTodoUser} from './api/TodoApiService'
import { useAuth } from "../security/AuthContext"
import { useNavigate } from 'react-router-dom'

function ListTodosComponent(){

    const today=new Date()
    const targetDate=new Date(today.getFullYear() + 12, today.getMonth(), today.getDay())

    const [todos, setTodos]=useState([])

    const [message, setMessage]=useState(null)

    const authContext=useAuth()

    const username=authContext.username
    
    // const todos=[
    //     // {id:1, description:'Learn AWS', isdone:false, targetDate:targetDate},
    //     // {id:2, description:'Learn Full Stack',isdone:false, targetDate:targetDate},
    //     // {id:3, description:'Learn Devops', isdone:false, targetDate:targetDate}
    // ]
    const navigate=useNavigate()

    useEffect (
        () => refreshTodos(),[]
    )

    function refreshTodos(){

        retrieveTodo(username)
            .then((response) => {setTodos(response.data)})
            .catch((error) => console.log(error))
    
        }

    function deleteTodo(id){

        deleteTodoUser(username ,id)
            .then(
                () => {setMessage(`Delete of todo with ${id} successful`)
                refreshTodos()
            }
            )
            .catch(error => console.log(error))
    }

    function updateTodo(id){

        console.log("Clicks!"+ id)
        navigate(`/todos/${id}`)
    }

    function addNewTodo(){
        navigate('/todos/-1')
    }

    return(
        <div className="contain" style={{textAlign:"center"}}>
            <h1>Things you want to do!</h1>
            {message && <div className="alert alert-warning">{message}</div>}
            
            <div className="d-flex justify-content-center ms-2">
                <table className='table'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Description</th>
                            <th>IS Done?</th>
                            <th>TargetDate</th>
                            <th>Delete</th>
                            <th>Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                        
                            todos.map(todo => (
                                <tr key={todo.id}>
                                    <td>{todo.id}</td>
                                    <td>{todo.description}</td>
                                    <td>{todo.done.toString()}</td>
                                    <td>{todo.targetDate ? new Date(todo.targetDate).toDateString() : ''}</td>
                                    <td><button className=' btn btn-warning' onClick={() => deleteTodo(todo.id)}>Delete</button></td>
                                    <td><button className='btn btn-success' onClick={() => updateTodo(todo.id)}>Update</button></td>
                                </tr>
                            ))
                        
                        }
                    </tbody>
                </table>
            </div>
            <div className='btn btn-success' onClick={addNewTodo}>Add New Todo</div>
        </div>
    )
}
export default ListTodosComponent