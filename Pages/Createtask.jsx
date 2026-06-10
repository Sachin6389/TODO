import React from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {GetTasks} from "../Storage/Product.js"
import{ CommonButton,Input ,Logo} from '../Component/index.js'
import { useDispatch , useSelector } from 'react-redux'
import{useForm} from 'react-hook-form'
import { useState } from 'react'
import axios from 'axios'
function CreateTask() {
    const backurl=import.meta.env.VITE_BACKEND_URL_TASK;
    const navigate = useNavigate();
        const dispatch = useDispatch();
        const{register,handleSubmit} = useForm();
        const[error,seterror] = useState("");
        const Userdata = useSelector((state) => state.auth.userdata);
        const CreateTask=async(data)=>{
            seterror("")
         try {

            const session = await axios.post(`${backurl}/creatasks`, {
                title: data.title,
                description: data.description,
                status: "pending",
                userId: Userdata?.user?._id
            }, {
                headers: {
                    Authorization: `Bearer ${Userdata?.accessToken}`,
                }
            });
            

            if (session.data.success) {
                const taskdata = session.data.massage;
                
                
                dispatch(GetTasks(taskdata));
                navigate("/products");
            }

        } catch (error) {
        
            
            seterror(error.response.data.data || "Task creation failed");
        }
        }
    return (
        <div className="flex items-center justify-center">
        <div className={`mx-auto w-full max-w-lg bg-gray-300 rounded-xl p-10 border border-black/10`}>
        <div className="mb-2 flex justify-center">
                <span className="inline-block w-full max-w-[100px]">
                    <Logo width="100%" />
                </span>
            </div>
            <h2 className="text-center text-2xl font-bold leading-tight">Create Task</h2>
            
            {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

            <form onSubmit={handleSubmit(CreateTask)}>
                <div className='space-y-5'>
                   
                    <Input
                    label="Title: "
                    placeholder="Enter task title"
                    {...register("title", {
                        required: true,
                    })}
                    />
                    <Input
                    label="Description: "
                    placeholder="Enter task description"
                    {...register("description", {
                        required: true,
                    })}
                    />
                    
                   
                    <CommonButton type="submit" className="w-full hover:bg-blue-600 bg-green-400 text-white py-1.5">
                        Create Task
                    </CommonButton>
                </div>
            </form>
        </div>

</div>
    )
}

export default CreateTask
