import React from "react";
import { Box, Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useNavigate } from "react-router-dom";

// ✅ Named imports (MATCHES your assets/index.ts)
import {
  client,
  engineerCompany,
  engineer,
  rd,
  brandAffiliate,
} from "../assets";

/* ------------------------------------
   Sidebar role configuration
------------------------------------ */
const roles = [
  { id: "client", label: "Client", icon: client },
  { id: "company", label: "Engineering Company", icon: engineerCompany },
  { id: "engineer", label: "Engineer", icon: engineer },
  { id: "rnd", label: "R&D", icon: rd },
  {
    id: "brandAffiliate",
    label: "Brand Affiliate",
    icon: brandAffiliate,
  },
];

/* ------------------------------------
   Sidebar Component
------------------------------------ */
const Sidebar = ({ active }: { active?: string }) => {
  const navigate = useNavigate();

  return (
    <>
      {/* ---------------- Mobile Sidebar ---------------- */}
      <Box
        sx={{
          display: { xs: "flex", sm: "none" },
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 50,
          bgcolor: "#fff",
          boxShadow: "0 -4px 12px rgba(0,0,0,0.1)",
          justifyContent: "space-around",
          alignItems: "center",
          zIndex: 1000,
        }}
      >
        {roles.map((item) => (
          <Box
            key={item.id}
            onClick={() => navigate(`/settings/${item.id}`)}
            sx={{
              cursor: "pointer",
              opacity: active === item.id ? 1 : 0.6,
            }}
          >
            <img src={item.icon} alt={item.label} height={22} />
          </Box>
        ))}
      </Box>

      {/* ---------------- Desktop Sidebar ---------------- */}
      <Box
        sx={{
          display: { xs: "none", sm: "block" },
          width: 320,
          p: 2.5,
          bgcolor: "#fff",
          borderRadius: "18px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
          fontFamily: "Segoe UI, sans-serif",
        }}
      >
        <Typography
          sx={{
            color: "#833734",
            fontSize: 14,
            fontWeight: 600,
            mb: 2,
          }}
        >
          Select Roles:
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {roles.map((role) => {
            const isActive = active === role.id;

            return (
              <Box
                key={role.id}
                onClick={() => navigate(`/settings/${role.id}`)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: "14px 18px",
                  borderRadius: "14px",
                  bgcolor: isActive ? "#eda34c" : "#f7f9fc",
                  color: isActive ? "#fff" : "#364153",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                  boxShadow: isActive
                    ? "0 6px 16px rgba(237,163,76,0.45)"
                    : "none",
                  "&:hover": {
                    bgcolor: isActive ? "#eda34c" : "#eef2f7",
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 24,
                      height: 24,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={role.icon}
                      alt={role.label}
                      style={{ objectFit: "contain" }}
                    />
                  </Box>

                  <Typography sx={{ fontSize: 15, fontWeight: 500 }}>
                    {role.label}
                  </Typography>
                </Box>

                {isActive && (
                  <ChevronRightIcon sx={{ fontSize: 18, color: "#fff" }} />
                )}
              </Box>
            );
          })}
        </Box>
      </Box>
    </>
  );
};

export default Sidebar;
