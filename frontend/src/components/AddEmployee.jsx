import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function AddEmployee(){

const navigate = useNavigate();

const [employee,setEmployee]=useState({
    name:"",
    email:"",
    department:"",
    role:"",
    salary:""
});


const handleChange=(e)=>{
    setEmployee({
        ...employee,
        [e.target.name]:e.target.value
    });
};


const saveEmployee=(e)=>{
    e.preventDefault();

    const token = localStorage.getItem("access");
    console.log(token)

        axios.post(
        "http://127.0.0.1:8000/api/employees/",
        employee,
        {
            headers: {
            "Authorization": `Bearer ${token}`
            }
        }
        )
        .then(() => {
        navigate("/");
        })
        .catch(err => console.log(err));
};


return(
<div>

<h2>Add Employee</h2>

<form onSubmit={saveEmployee}>

<input
name="name"
placeholder="Name"
onChange={handleChange}
/>

<br/>

<input
name="email"
placeholder="Email"
onChange={handleChange}
/>

<br/>

<input
name="department"
placeholder="Department"
onChange={handleChange}
/>

<br/>

<input
name="role"
placeholder="Role"
onChange={handleChange}
/>

<br/>

<input
name="salary"
placeholder="Salary"
onChange={handleChange}
/>

<br/>

<button type="submit">
Save
</button>

</form>

</div>
)
}

export default AddEmployee;