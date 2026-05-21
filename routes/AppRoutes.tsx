import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../page/Login";
import Signup from "../page/SignUp";
import Dashboard from "../page/Dashboard";
// import ChangePassword from "../page/ChangePassword.tsx";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* <Route path="/settings" element={<ChangePassword />} /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
