import { retrieveTodoUserId } from "./api/TodoApiService"
import { useAuth } from "../security/AuthContext"
import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState,  } from "react"
import { Formik, Form, Field, ErrorMessage} from "formik"
import {updateTodoUser,createTodoApi} from '../TodoComponent/api/TodoApiService'
import moment from 'moment'

export function UpdateTodouser(){

    const {id}=useParams()
    const authContext=useAuth()
    const username=authContext.username
    const [description, setDescription]=useState('')
    const [targetDate, setTargetDate]=useState('')
    const navigate=useNavigate()


    useEffect(() => 
        retrieveTodos(),
    [id])

    function retrieveTodos(){
        if(id!=-1){
            retrieveTodoUserId(username,id)
            .then((response) => {
                setDescription(response.data.description)
                setTargetDate(response.data.targetDate)
            })
            .catch((error) => console.log(error))
        }
        
    }

    function onSubmit(values){
        
        const todo={
            id:id,
            username:username,
            description: values.description,
            targetDate:values.targetDate,
            done: false
        }
        
        if(id==-1){
            createTodoApi(username,todo)
                .then((response) => {
                    navigate('/todos')
                })
                .catch(error => console.log(error))
        }
        else{
            updateTodoUser(username,id,todo)
                .then((response) => {
                navigate('/todos')
                })
                .catch((error) => {
                console.log(error)
                })

        }
        
    }
    function validate(values){
        let errors={
            // description:"Enter a valid description!",
            // targetDate:"Enter a valid date..."
        }
        if(values.description.length<5){
            errors.description='Enter atleast 5 characters'
        }
        if(values.targetDate == null || values.targetDate == '' ){
            errors.targetDate='Enter a target Date'
        }
        
        return errors
    }
    return(
        <div className="container">
            <h1>Enter Todo Details:</h1>
            <div>
                <Formik initialValues={{description, targetDate}}
                        enableReinitialize={true}
                        onSubmit={onSubmit}
                        validate={validate}

                    >   
                    {
                        (props) => (
                            <Form>
                                <ErrorMessage 
                                    name="description" component="div" className="alert alert-warning"
                                />
                                <ErrorMessage 
                                    name="targetDate" component="div" className="alert alert-warning"
                                />
                                <fieldset className="form-group">
                                    <label>Description</label>
                                    <Field type="text" className="form-control" name="description"/>
                                </fieldset>
                                <fieldset className="form-group">
                                    <label>Target Date</label>
                                    <Field type="date" className="form-control" name="targetDate"/>
                                </fieldset>
                                <div>
                                    <button className="btn btn-success" type="submit">Save</button>
                                </div>
                            </Form>
                        )
                    }
                </Formik>
            </div>
        </div>
    )
}