import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";


function EditEmployee(){

const {id}=useParams();
const navigate=useNavigate();

const [employee,setEmployee]=useState({
    name:"",
    email:"",
    department:"",
    role:"",
    salary:""
});


useEffect(()=>{

    const token = localStorage.getItem("access");

    axios.get(
        `http://127.0.0.1:8000/api/employees/${id}/`,
        {
            headers:{
                Authorization:`Bearer ${token}`
            }
        }
    )
    .then(res=>{
        setEmployee(res.data);
    })
    .catch(err=>console.log(err));

},[id]);


const handleChange=(e)=>{
    setEmployee({
        ...employee,
        [e.target.name]:e.target.value
    });
};


const updateEmployee=(e)=>{
    e.preventDefault();

   const token = localStorage.getItem("access");

axios.put(
    `http://127.0.0.1:8000/api/employees/${id}/`,
    employee,
    {
        headers:{
            Authorization:`Bearer ${token}`
        }
    }
)
    .then(()=>{
        navigate("/");
    })
    .catch(err=>console.log(err));
};


return(

<div>

<h2>Edit Employee</h2>

<form onSubmit={updateEmployee}>

<input
name="name"
value={employee.name}
onChange={handleChange}
/>

<br/>

<input
name="email"
value={employee.email}
onChange={handleChange}
/>

<br/>

<input
name="department"
value={employee.department}
onChange={handleChange}
/>

<br/>

<input
name="role"
value={employee.role}
onChange={handleChange}
/>

<br/>

<input
name="salary"
value={employee.salary}
onChange={handleChange}
/>

<br/>

<button type="submit">
Update
</button>

</form>

</div>

)
}


export default EditEmployee;