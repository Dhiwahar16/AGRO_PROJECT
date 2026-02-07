import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";

import Dashboard from "./pages/Dashboard";
import Devices from "./pages/Devices";
import Crops from "./pages/Crops";
import Disease from "./pages/Disease";
import Notifications from "./pages/Notifications";
import Services from "./pages/Services";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/devices" element={<Devices />} />
          <Route path="/crops" element={<Crops />} />
          <Route path="/disease" element={<Disease />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
