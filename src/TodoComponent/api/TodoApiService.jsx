import axios from 'axios'
import { apiClient } from './ApiClient'


export function retrieveTodo(username){

    return apiClient.get(`/users/${username}/todos`)
}

export function deleteTodoUser(username,id){
    return apiClient.delete(`user/${username}/todos/${id}`)
}


export function retrieveTodoUserId(username,id){

    return apiClient.get(`users/${username}/todos/${id}`)
}

export function updateTodoUser(username, id, todo){
    return apiClient.put(`/users/${username}/todos/${id}`, todo)
}

export function createTodoApi(username, todo){
    return apiClient.post(`/users/${username}/todos`, todo)
}