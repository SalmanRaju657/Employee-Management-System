import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register(){

    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async(e)=>{
        e.preventDefault();

        try{
            await axios.post(
                "http://127.0.0.1:8000/api/register/",
                {
                    username: username,
                    password: password
                }
            );

            alert("Registration Successful");
            navigate("/login");

        }
        catch(err){
            alert("Registration Failed");
        }
    }


return(
<div className="container mt-5">

<div className="card shadow p-4">

<h2 className="text-center mb-4">
Register
</h2>

<form onSubmit={handleRegister}>

<input
type="text"
placeholder="Username"
className="form-control mb-3"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="form-control mb-3"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>


<button className="btn btn-primary w-100">
Register
</button>

</form>

<p className="mt-3 text-center">
Already have account? 
<Link to="/login"> Login</Link>
</p>

</div>

</div>
)

}

export default Register;