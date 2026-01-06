import { Container } from "@mui/material";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import RoleSettingsWrapper from "./pages/RoleSettingsWrapper";

const App = () => {
  return (
    <Container maxWidth="lg" sx={{ width: "100vw", p: 2 }}>
      {/* HEADER */}
      <Header onSave={() => {}} />

      {/* ROUTES */}
      <Routes>
        <Route path="/settings/:role" element={<RoleSettingsWrapper />} />

        {/* DEFAULT */}
        <Route
          path="*"
          element={<Navigate to="/settings/client" replace />}
        />
      </Routes>
    </Container>
  );
};

export default App;
