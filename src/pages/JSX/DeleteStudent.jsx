import Sidebar from "../../component/Sidebar.jsx";

function DeleteStudent() {
  return (
    <div>
        <Sidebar />
    <div style={{ padding: '24px', background: '#fff', borderRadius: '10px' }}>
      <h2>Delete Student</h2>
      <p>Select a student record to remove it from the system.</p>
      <ul>
        <li>Alice Johnson <button style={{ marginLeft: '10px' }}>Delete</button></li>
        <li>Brian Smith <button style={{ marginLeft: '10px' }}>Delete</button></li>
        <li>Clara David <button style={{ marginLeft: '10px' }}>Delete</button></li>
      </ul>
    </div>
    </div>
  );
}

export default DeleteStudent;