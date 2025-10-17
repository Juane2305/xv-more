import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Invitacion from "./components/Invitacion";
import InvitacionMisa from "./components/InvitacionMisa";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/fiesta" element={<Invitacion />} />
        <Route path="/misa" element={<InvitacionMisa />} />
        <Route path="*" element={<Navigate to="/fiesta" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
