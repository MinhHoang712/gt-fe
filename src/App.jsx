
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";

import MainLayout from "./layouts/MainLayouts";
import Home from "./pages/Home/Home";
import Vehicles from "./pages/Vehicles/Vehicles.";
import Users from "./pages/Users/Users";
import Organizations from "./pages/Organizations/Organizations";
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/organization" element={<Organizations />} />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
