// import React, { useEffect, useState } from 'react'
// import './List.css'
// import { url, currency } from '../../assets/assets'
// import axios from 'axios';
// import { toast } from 'react-toastify';

// const List = () => {

//   const [list, setList] = useState([]);

//   const fetchList = async () => {
//     const response = await axios.get(`${url}/api/service/list`)
//     if (response.data.success) {
//       setList(response.data.data);
//     }
//     else {
//       toast.error("Error")
//     }
//   }

//   const removeService = async (foodId) => {
//     const response = await axios.post(`${url}/api/service/remove`, {
//       id: foodId
//     })
//     await fetchList();
//     if (response.data.success) {
//       toast.success(response.data.message);
//     }
//     else {
//       toast.error("Error")
//     }
//   }

//   useEffect(() => {
//     fetchList();
//   }, [])

//   return (
//     <div className='list add flex-col'>
//       <p>All Services List</p>
//       <div className='list-table'>
//         <div className="list-table-format title">
//           <b>Image</b>
//           <b>Name</b>
//           <b>Category</b>
//           <b>Price</b>
//           <b>Action</b>
//         </div>
//         {list.map((item, index) => {
//           return (
//             <div key={index} className='list-table-format'>
//               <img src={`${url}/images/` + item.image} alt="" />
//               <p>{item.name}</p>
//               <p>{item.category}</p>
//               <p>{currency}{item.price}</p>
//               <p className='cursor' onClick={() => removeService(item._id)}>x</p>
//             </div>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

// export default List
import React, { useEffect, useState } from 'react';
import axios from 'axios';
// import './EmployeeList.css'; // Import the CSS file
import { toast } from 'react-toastify'; // Assuming you use react-toastify for notifications

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [error, setError] = useState(null);
    const url = "http://localhost:4000"; // Define base URL

    const fetchEmployees = async () => {
        setError(null); // Reset error on fetch
        try {
            const response = await axios.get(`${url}/api/employee/list`);
            if (response.data.success && Array.isArray(response.data.data)) {
                setEmployees(response.data.data);
            } else {
                console.error("Fetched data is not valid:", response.data);
                setEmployees([]);
                setError(response.data.message || 'Received invalid data format');
                toast.error(response.data.message || 'Received invalid data format');
            }
        } catch (err) {
            setError('Failed to fetch employees');
            console.error(err);
            toast.error('Failed to fetch employees');
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const removeEmployee = async (employeeId) => {
        try {
            const response = await axios.post(`${url}/api/employee/remove`, { id: employeeId });
            if (response.data.success) {
                toast.success(response.data.message);
                await fetchEmployees(); // Refetch the list after successful removal
            } else {
                toast.error(response.data.message || "Error removing employee");
            }
        } catch (err) {
            toast.error("Failed to remove employee");
            console.error("Error removing employee:", err);
        }
    };


    if (error && employees.length === 0) { // Show error only if list is empty
        return <div style={{ color: 'red', padding: '20px' }}>{error}</div>;
    }

    return (
        <div className='employee-list list add flex-col'> {/* Added list, add, flex-col for potential shared styles */}
            <h2>Employee List</h2>
            <div className="list-table">
                <div className="list-table-format title">
                    <b>Name</b>
                    <b>Email</b>
                    <b>Phone</b>
                    <b>Skill</b>
                    <b>Action</b> {/* Added Action Header */}
                </div>
                {employees.length > 0 ? (
                    employees.map((emp) => (
                        <div key={emp._id} className='list-table-format'>
                            <p>{emp.name}</p>
                            <p>{emp.email}</p>
                            <p>{emp.ph}</p>
                            <p>{emp.skill}</p>
                            {/* Added Remove Button */}
                            <p onClick={() => removeEmployee(emp._id)} className='cursor'>X</p>
                        </div>
                    ))
                ) : (
                     <div className='list-table-format'>
                         <p colSpan="5" style={{ textAlign: 'center' }}>No employees found.</p>
                     </div>
                )}
            </div>
        </div>
    );
};

export default EmployeeList;
