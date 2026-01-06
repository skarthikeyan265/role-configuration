import React, { useState } from "react";
import { Box, Typography, Grid, Paper, Switch, TextField } from "@mui/material";

// Assets
import {
  client,
  engineerCompany,
  engineer,
  rd,
  brandAffiliate,
  projectCapabilities,
  directoryVisibility,
  interactionLimits,
  greaterThen,
  allowPostingProjects,
  allowViewingProjectMarket,
} from "../assets";
import { ImOpt } from "react-icons/im";
import CommissionSettings from "./CommissionSettings";

/* ----------------------------------
   Icon Image
---------------------------------- */
const IconImg = ({ src, size = 22, bgColor }) => (
  <Box
    sx={{
      width: size,
      height: size,
      borderRadius: 2,
      bgcolor: bgColor || "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <img
      src={src}
      alt=""
      style={{ width: "70%", height: "70%", objectFit: "contain" }}
    />
  </Box>
);

/* ----------------------------------
   Green Toggle
---------------------------------- */
const Toggle = ({ checked, onChange, disabled }) => (
  <Switch
    checked={checked}
    onChange={onChange}
    disabled={disabled}
    sx={{
      "& .MuiSwitch-switchBase.Mui-checked": {
        color: "#22c55e",
      },
      "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
        backgroundColor: "#22c55e",
      },
    }}
  />
);

/* ----------------------------------
   Section Header
---------------------------------- */
const SectionHeader = ({ icon, title, subtitle }) => (
  <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
    <IconImg src={icon} size={24} />
    <Box>
      <Typography fontWeight={600} color="#833734">
        {title}
      </Typography>
      <Typography fontSize={13} color="#6B7280">
        {subtitle}
      </Typography>
    </Box>
  </Box>
);

/* ----------------------------------
   Capability Row
---------------------------------- */
const CapabilityRow = ({ icon, title, desc, value, onChange }) => (
  <Paper
    sx={{
      p: 2,
      mt: 2,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderRadius: 2,
      border: "3px solid #E5E7EB",
      backgroundColor: "#F9FAFB",
    }}
  >
    <Box sx={{ display: "flex", gap: 2 }}>
      <IconImg src={icon} size={24} />
      <Box>
        <Typography fontWeight={500}>{title}</Typography>
        <Typography fontSize={13} color="#6A7282">
          {desc}
        </Typography>
      </Box>
    </Box>
    <Toggle checked={value} onChange={onChange} />
  </Paper>
);

/* ----------------------------------
   MAIN COMPONENT
---------------------------------- */
const BrandAffiliateSettings = () => {
  /* ---------- LOCAL STATES (UI ONLY) ---------- */
  const [capabilities, setCapabilities] = useState({
    post: true,
    view: true,
  });

  const [directory, setDirectory] = useState({
    engineers: true,
    rd: false,
    clients: false,
    brandAffiliate: true,
  });

  const [projectVisibility, setProjectVisibility] = useState([
    {
      label: "Engineers’ Projects",
      icon: engineer,
      visible: true,
      approach: true,
    },
    {
      label: "Engineering Company Projects",
      icon: engineerCompany,
      visible: true,
      approach: false,
    },
    { label: "Client Projects", icon: client, visible: false, approach: false },
    { label: "R&D Projects", icon: rd, visible: false, approach: false },
    {
      label: "Brand Affiliate Projects",
      icon: brandAffiliate,
      visible: true,
      approach: true,
    },
  ]);

  /* ---------- TOGGLE HANDLERS ---------- */
  const toggleVisibility = (index) => {
    const updated = [...projectVisibility];
    updated[index].visible = !updated[index].visible;
    if (!updated[index].visible) updated[index].approach = false;
    setProjectVisibility(updated);
  };

  const toggleApproach = (index) => {
    const updated = [...projectVisibility];
    updated[index].approach = !updated[index].approach;
    setProjectVisibility(updated);
  };

  /* ---------- ✅ SUMMARY FIX (IMPORTANT) ---------- */
  const totalProjects = projectVisibility.length;

  const visibleCount = projectVisibility.filter((p) => p.visible).length;

  const approachCount = projectVisibility.filter(
    (p) => p.visible && p.approach
  ).length;

  /* ---------- RENDER ---------- */
  return (
    <Box sx={{ maxWidth: 920, mx: "auto", p: { xs: 2, md: 3 } }}>
      {/* HEADER */}
      <Paper
        sx={{
          p: 2.5,
          mb: 3,
          display: "flex",
          gap: 2,
          borderRadius: 3,
          border: "3px solid #E49B47",
          backgroundImage: "linear-gradient(#FFF7ED, #FFFBEB)",
        }}
      >
        <IconImg src={brandAffiliate} size={34} bgColor="#E49B47" />
        <Box>
          <Typography fontSize={18} fontWeight={600} color="#833734">
            Brand Affiliate Settings
          </Typography>
          <Typography fontSize={13} color="#BB4D00">
            Configure capabilities and access permissions
          </Typography>
        </Box>
      </Paper>

      {/* PROJECT CAPABILITIES */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <SectionHeader
          icon={projectCapabilities}
          title="Project Capabilities"
          subtitle="Control what this role can do with projects"
        />
        <CapabilityRow
          icon={allowPostingProjects}
          title="Allow Posting Projects"
          desc="Can create and publish new projects"
          value={capabilities.post}
          onChange={() =>
            setCapabilities({ ...capabilities, post: !capabilities.post })
          }
        />
        <CapabilityRow
          icon={allowViewingProjectMarket}
          title="Allow Viewing Project Market"
          desc="Can browse and search available projects"
          value={capabilities.view}
          onChange={() =>
            setCapabilities({ ...capabilities, view: !capabilities.view })
          }
        />
      </Paper>

      {/* DIRECTORY VISIBILITY */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <SectionHeader
          icon={directoryVisibility}
          title="Directory Visibility"
          subtitle="Choose which user directories this role can see"
        />
        <Grid container spacing={2}>
          {[
            { key: "engineers", label: "Engineers", icon: engineer },
            { key: "rd", label: "R&D", icon: rd },
            { key: "clients", label: "Clients", icon: client },
            {
              key: "brandAffiliate",
              label: "Brand Affiliate",
              icon: brandAffiliate,
            },
          ].map((item) => (
            <Grid item xs={12} sm={6} key={item.key}>
              <Paper
                onClick={() =>
                  setDirectory({
                    ...directory,
                    [item.key]: !directory[item.key],
                  })
                }
                sx={{
                  p: 2,
                  display: "flex",
                  gap: 2,
                  cursor: "pointer",
                  borderRadius: 2,
                  border: directory[item.key]
                    ? "3px solid #00C950"
                    : "3px solid #D1D5DC",
                  bgcolor: directory[item.key] ? "#F0FDF4" : "#F9FAFB",
                }}
              >
                <IconImg src={item.icon} size={20} />
                <Box>
                  <Typography fontWeight={500}>{item.label}</Typography>
                  <Typography fontSize={13} color="#6B7280">
                    {directory[item.key] ? "Visible" : "Hidden"}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Paper>
      {/* INTERACTION LIMITS */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <SectionHeader
          icon={interactionLimits}
          title="Interaction Limits"
          subtitle="Define how this role can interact with others"
        />
        <div
          style={{
            background: "linear-gradient(90deg, #FAF5FF 0%, #FDF2F8 100%)",
            padding: "15px",
            border: "3px solid #DAB2FF",
            borderRadius: "10px",
          }}
        >
          <Typography fontSize={13} mb={1} color="#59168B">
            <strong>Approach Method</strong> - How can they contact other users?
          </Typography>

          <TextField
            fullWidth
            placeholder="How can they contact other users?"
            sx={{
              height: 35,
              "& .MuiOutlinedInput-root": {
                height: 35,
                borderRadius: 1.5,
                "& fieldset": {
                  border: "3px solid #DAB2FF",
                },
                "&:hover fieldset": {
                  border: "3px solid #DAB2FF",
                },
                "&.Mui-focused fieldset": {
                  border: "3px solid #DAB2FF",
                },
              },
            }}
          />

          <Paper
            sx={{
              mt: 2,
              p: 1.5,
              borderRadius: 2,
              bgcolor: "#FAF5FF",
              border: "3px solid #C084FC",
            }}
          >
            <Typography fontSize={12} color="#364153">
              ✉️ This role can send direct messages to other users without
              restrictions.
            </Typography>
          </Paper>
        </div>
      </Paper>

      {/* PROJECT VISIBILITY SETTINGS */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <SectionHeader
          icon={projectCapabilities}
          title="Project Visibility Settings"
          subtitle="Control which projects Client can see and approach"
        />

        {projectVisibility.map((item, index) => (
          <Paper
            key={item.label}
            sx={{
              p: 2,
              mt: 2,
              borderRadius: 2,
              border: item.visible ? "3px solid #7BF1A8" : "3px solid #D1D5DC",
              backgroundImage: item.visible
                ? "linear-gradient(90deg, #F0FDF4, #ECFDF5)"
                : "linear-gradient(90deg, #F9FAFB, #F9FAFB)",
            }}
          >
            <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
              <IconImg src={item.icon} size={24} />
              <Box>
                <Typography fontWeight={500}>{item.label}</Typography>
                <Typography fontSize={13}>
                  {item.visible ? "Visible" : "Hidden"}
                </Typography>
              </Box>
            </Box>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 1.5 }}>
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography fontSize={13}>Project Visibility</Typography>
                    <Toggle
                      checked={item.visible}
                      onChange={() => toggleVisibility(index)}
                    />
                  </Box>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Paper sx={{ p: 1.5 }}>
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography fontSize={13}>Can Approach</Typography>
                    <Toggle
                      checked={item.approach}
                      disabled={!item.visible}
                      onChange={() => toggleApproach(index)}
                    />
                  </Box>
                </Paper>
              </Grid>
            </Grid>

            {!item.visible && (
              <Paper
                sx={{
                  mt: 2,
                  p: 1,
                  bgcolor: "#FEFCE8",
                  border: "3px solid #FFDF20",
                  display: "flex",
                  gap: 1,
                }}
              >
                <IconImg src={greaterThen} size={14} />
                <Typography fontSize={12}>
                  Enable visibility first to allow approach
                </Typography>
              </Paper>
            )}
          </Paper>
        ))}
      </Paper>

      {/* ✅ SUMMARY*/}
      <Paper
        sx={{
          p: 2,
          borderRadius: 2,
          backgroundImage: "linear-gradient(90deg, #EFF6FF, #EEF2FF)",
          border: "3px solid #8EC5FF",
          mb: 3,
        }}
      >
        <Typography fontWeight={600} color="#1C398E">
          Summary
        </Typography>
        <Typography fontSize={14} color="#193CB8">
          Client can view {visibleCount} of {totalProjects} project categories
          and approach {approachCount} of them.
        </Typography>
      </Paper>
      <CommissionSettings />
    </Box>
  );
};

export default BrandAffiliateSettings;
