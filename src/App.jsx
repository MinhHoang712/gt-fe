
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";

import MainLayout from "./layouts/MainLayouts";
import Home from "./pages/Home/Home";
import Vehicles from "./pages/Vehicles/Vehicles.";
import Users from "./pages/Users/Users";
import Organizations from "./pages/Organizations/Organizations";
import Violations from "./pages/Violations/Violations";
import Violation from "./pages/Violations/Violation";
import CreateViolation from "./pages/Violations/CreateViolation";
import InspectionsRequest from "./pages/Inspections/InspectionsRequest";
import CreateInspections from "./pages/Inspections/CreateInspections";
import Officers from "./pages/Users/Officers";
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/officers" element={<Officers />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/organization" element={<Organizations />} />
          <Route path="/violations" element={<Violations />} />
          <Route path="/violation/:id" element={<Violation />} />
          <Route path="/violations/create" element={<CreateViolation />} />
          <Route path="/inspection-request" element={<InspectionsRequest />} />
          <Route path="/inspection-request/create" element={<CreateInspections />} />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
