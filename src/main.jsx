import { createRoot } from 'react-dom/client'
import Login from './pages/JSX/Login.jsx'
import ShowStudent from './pages/JSX/ShowStudent.jsx'
import AddStudent from './pages/JSX/AddStudent.jsx'
import UpdateStudent from './pages/JSX/UpdateStudent.jsx'
import DeleteStudent from './pages/JSX/DeleteStudent.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/show-student" element={<ShowStudent />} />
      <Route path="/add-student" element={<AddStudent />} />
      <Route path="/update-student" element={<UpdateStudent />} />
      <Route path="/delete-student" element={<DeleteStudent />} />
    </Routes>    
  </BrowserRouter>
)