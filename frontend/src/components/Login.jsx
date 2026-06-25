import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async(e)=>{
        e.preventDefault();

        try{
            const res = await axios.post(
                "http://127.0.0.1:8000/api/token/",
                {
                    username: username,
                    password: password
                }
            );

            localStorage.setItem("access",res.data.access);
            localStorage.setItem("refresh",res.data.refresh);

            navigate("/");

        }
        catch(err){
            alert("Invalid Login");
        }
    }


return(
<div className="container mt-5">

<div className="card shadow p-4 mx-auto" style={{width:"400px"}}>

<h2 className="text-center mb-3">
Login
</h2>

<form onSubmit={handleLogin}>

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
Login
</button>


</form>

</div>

</div>
)

}

export default Login;