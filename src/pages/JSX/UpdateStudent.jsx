import Sidebar from "../../component/Sidebar";

function UpdateStudent() {
  return (
    <div>
        <Sidebar />
    <div style={{ padding: '24px', background: '#fff', borderRadius: '10px' }}>
      <h2>Update Student</h2>
      <p>Modify student details such as contact information or city.</p>
      <form style={{ display: 'grid', gap: '12px', maxWidth: '400px' }}>
        <input placeholder="Student Name" style={{ padding: '10px' }} />
        <input placeholder="Email" style={{ padding: '10px' }} />
        <input placeholder="Phone Number" style={{ padding: '10px' }} />
        <input placeholder="City" style={{ padding: '10px' }} />
        <button type="submit" style={{ padding: '10px', background: '#123456', color: '#fff', border: 'none', borderRadius: '6px' }}>
          Update Student
        </button>
      </form>
    </div>
    </div>
  );
}

export default UpdateStudent;