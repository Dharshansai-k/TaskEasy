import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '../components/common/AppLayout.jsx';
import ProtectedRoute from '../components/common/ProtectedRoute.jsx';
import CreateTask from '../pages/CreateTask.jsx';
import Dashboard from '../pages/Dashboard.jsx';
import EditTask from '../pages/EditTask.jsx';
import Login from '../pages/Login.jsx';
import NotFound from '../pages/NotFound.jsx';
import Register from '../pages/Register.jsx';
import Tasks from '../pages/Tasks.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/tasks/new" element={<CreateTask />} />
          <Route path="/tasks/:id/edit" element={<EditTask />} />
        </Route>
      </Route>
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
