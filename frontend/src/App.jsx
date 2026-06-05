import { useEffect, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

function App()
{
    const [employees,setEmployees]=useState([]);
    const [loading,setLoading]=useState(true);

    const[editEmployee,setEditEmployee]=useState(null);

    const [searchTerm, setSearchTerm]=useState("");

    const fetchEmployees = async ()=>{
        try{
            const response= await fetch(
                "http://127.0.0.1:8000/api/employees/"
            )
            const data = await response.json();
            setEmployees(data);
        }
        catch(error){
            console.log(error);
        }
        finally{
            setLoading(false);
        }
    }

    const deleteEmployee = async(id) =>{
        try{
            const response = await fetch(
            `http://127.0.0.1:8000/api/employees/${id}/`,{
                method: "DELETE",
            }
            );
            if (response.ok){
                fetchEmployees();
            }
        }
        catch(error){
            console.log(error)
        }
    }

    useEffect(()=>{
        fetchEmployees();
    },[]
    );


    const filteredEmployees = employees.filter((employee)=> employee.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div>
            <EmployeeForm fetchEmployees={fetchEmployees} editEmployee={editEmployee} setEditEmployee={setEditEmployee}/>

            <hr/>

        
        <div>
        <input type="text" value={searchTerm} placeholder="Search..." onChange={(e)=>setSearchTerm(e.target.value)}/>
        </div>

            <EmployeeList filteredEmployees={filteredEmployees} loading={loading} deleteEmployee={deleteEmployee} setEditEmployee={setEditEmployee}/>

        </div>
    );
}
 
export default App;