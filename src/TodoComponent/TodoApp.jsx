import Login from '../LoginComponents/login'
import Welcome from '../LoginComponents/welcome'
import {BrowserRouter, Navigate, Routes, Route} from 'react-router-dom'
import Error from '../LoginComponents/error'
import ListTodosComponent from './listTodos'
import Header from '../components/header'
import Logout from '../LoginComponents/logout'
import AuthProvider from '../security/AuthContext'
import {useAuth} from '../security/AuthContext'
import { UpdateTodouser } from './updateTodo'

function AuthenticatedRoute({children}){
    const authContext=useAuth()

    if(authContext.isAuthenticated)
        return children

    return <Navigate to="/" />
}

function TodoApp(){
    return (
        <div className="todo">
            <AuthProvider>
                <BrowserRouter>
                    <Header username="in28minutes"/>
                        <Routes>
                            <Route path='/' element={<Login/>}></Route>
                            <Route path='/login' element={<Login/>}></Route>
                            <Route path='/welcome/:username' element={
                                <AuthenticatedRoute>
                                    <Welcome/>
                                </AuthenticatedRoute>}>
                                </Route>
                            <Route path='/todos' element={
                                <AuthenticatedRoute>
                                <ListTodosComponent />
                                </AuthenticatedRoute>
                            }></Route>
                            
                            <Route path='/todos/:id' element={
                                <AuthenticatedRoute>
                                <UpdateTodouser />
                                </AuthenticatedRoute>
                            }></Route>

                            <Route path='/logout' element={
                                <AuthenticatedRoute>
                                <Logout />
                                </AuthenticatedRoute>
                            }></Route>
                            <Route path='*' element={
                                <AuthenticatedRoute>
                                    <Error/>
                                    </AuthenticatedRoute>
                                }></Route>
                        </Routes>
                
                </BrowserRouter>
                
            </AuthProvider>
            
        </div>
    )
}

export default TodoApp