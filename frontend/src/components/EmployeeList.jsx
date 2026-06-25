import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function EmployeeList(){

    const [employees,setEmployees]=useState([]);
    const [search,setSearch] = useState("");

    const totalEmployees = employees.length;

    const totalSalary = employees.reduce(
        (sum, emp) => sum + Number(emp.salary), 
        0
    );

    const itEmployees = employees.filter(
        emp => emp.department === "IT"
    ).length;

    const hrEmployees = employees.filter(
        emp => emp.department === "HR"
    ).length;

    useEffect(()=>{
        loadEmployees();
    },[]);

    const loadEmployees = async () => {
  try {
        const res = await axios.get("http://127.0.0.1:8000/api/employees/",
            {
            headers:{
            Authorization:`Bearer ${localStorage.getItem("access")}`
            }
            }
            );
            
        setEmployees(res.data);
    } catch (err) {
        console.log(err);
    }
};

const deleteEmployee = async (id) => {

 const confirmDelete = window.confirm(
   "Are you sure you want to delete this employee?"
 );

 if(confirmDelete){

  try {
   await axios.delete(`http://127.0.0.1:8000/api/employees/${id}/`,
        {
        headers:{
        Authorization:`Bearer ${localStorage.getItem("access")}`
        }
        }
        );

   alert("Employee deleted successfully");

   loadEmployees();

  } catch(err) {
   console.log(err);
  }

 }

};


return(
<>
<nav className="navbar navbar-dark bg-dark mb-4">
  <div className="container">
   <span className="navbar-brand mb-0 h1">
        Employee Management System
        </span>

        <button
        className="btn btn-danger"
        onClick={()=>{
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        window.location.href="/login";
        }}
        >
        Logout
        </button>
  </div>
</nav>

<div className="container mt-5">

    <div className="card shadow p-4">
    <div className="row mb-4 text-center">

  <div className="col-md-3">
    <div className="card bg-primary text-white p-3">
      <h5>Total Employees</h5>
      <h3>{totalEmployees}</h3>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card bg-success text-white p-3">
      <h5>IT Employees</h5>
      <h3>{itEmployees}</h3>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card bg-warning text-dark p-3">
      <h5>HR Employees</h5>
      <h3>{hrEmployees}</h3>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card bg-danger text-white p-3">
      <h5>Total Salary</h5>
      <h3>₹ {totalSalary}</h3>
    </div>
  </div>

</div>

      <h2 className="text-center mb-4">
        Employee Management System
      </h2>

      <Link 
        to="/add" 
        className="btn btn-primary mb-3"
      >
        Add Employee
      </Link>

    <input 
        type="text"
        placeholder="Search Employee..."
        className="form-control mb-3"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
    />
      <table className="table table-bordered table-hover text-center">

        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Role</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>


        <tbody>

        {
          employees.filter(emp =>
            emp.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((emp)=>(
            <tr key={emp.id}>

              <td>{emp.name}</td>

              <td>{emp.email}</td>

              <td>{emp.department}</td>

              <td>{emp.role}</td>

              <td>₹ {emp.salary}</td>


              <td>

              <Link 
                to={`/edit/${emp.id}`}
                className="btn btn-warning btn-sm me-2"
              >
                Edit
              </Link>


              <button
                onClick={()=>deleteEmployee(emp.id)}
                className="btn btn-danger btn-sm"
              >
                Delete
              </button>

              </td>

            </tr>
          ))
        }

        </tbody>

      </table>

    </div>

  </div>
</>
)
}

export default EmployeeList;