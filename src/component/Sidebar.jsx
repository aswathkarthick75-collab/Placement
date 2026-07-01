import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Sidebar() {
    const Navigate = useNavigate();
    return ( 
        <div style={{ backgroundColor: '#1e2a38', width: '220px', minHeight: '80  vh', padding: '20px 0' }}>
            <h1  style={{ color: '#ffffff', padding: '0 20px 16px', }}>Sidebar</h1>
            <h2 onClick={() => Navigate('/show-student')} style={{ color: '#94b4d4', padding: '10px 20px',  }}>Show Student</h2>
            <h2 onClick={() => Navigate('/update-student')} style={{ color: '#94b4d4', padding: '10px 20px',  }}>Update Student</h2>
            <h2 onClick={() => Navigate('/add-student')} style={{ color: '#94b4d4', padding: '10px 20px',  }}>Add Student</h2>
            <h2 onClick={() => Navigate('/delete-student')} style={{ color: '#94b4d4', padding: '10px 20px', }}>Delete Student</h2>
        </div>
     );
}

export default Sidebar;