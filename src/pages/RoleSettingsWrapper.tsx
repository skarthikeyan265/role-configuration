import React from "react";
import { Box } from "@mui/material";
import { useParams, Navigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";

import ClientSettings from "../components/ClientSettings";
import EngineeringCompanySettings from "../components/EngineeringCompanySettings";
import EngineerSettings from "../components/EngineerSettings";
import RDSettings from "../components/RDSettings";
import BrandAffiliateSettings from "../components/BrandAffiliateSettings";

/* -------------------- TYPES -------------------- */
export type RoleType =
  | "client"
  | "company"
  | "engineer"
  | "rnd"
  | "brandAffiliate";

const RoleSettingsWrapper: React.FC = () => {
  const { role } = useParams<{ role: RoleType }>();

  if (!role) {
    return <Navigate to="/settings/client" replace />;
  }

  const renderSettings = () => {
    switch (role) {
      case "client":
        return <ClientSettings />;

      case "company":
        return <EngineeringCompanySettings />;

      case "engineer":
        return <EngineerSettings />;

      case "rnd":
        return <RDSettings />;

      case "brandAffiliate":
        return <BrandAffiliateSettings />;

      default:
        return <Navigate to="/settings/client" replace />;
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: 3,
        mt: 3,
        alignItems: "flex-start",
      }}
    >
      {/* Sidebar */}
      <Sidebar active={role} />

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          bgcolor: "#fff",
          borderRadius: 3,
          minHeight: 400,
          p: { xs: 2, sm: 3 },
          boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        }}
      >
        {renderSettings()}
      </Box>
    </Box>
  );
};

export default RoleSettingsWrapper;
