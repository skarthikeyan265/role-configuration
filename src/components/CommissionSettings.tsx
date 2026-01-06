import { useState } from "react";
import {
  Box,
  Typography,
  Switch,
  Grid,
  TextField,
  Button,
  Paper,
} from "@mui/material";

import PaidIcon from "@mui/icons-material/Paid";
import StarIcon from "@mui/icons-material/Star";
import LockIcon from "@mui/icons-material/Lock";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const CommissionSettings = () => {
  const [active, setActive] = useState(false);

  return (
    <Box>
      {/* CARD */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          border: "3px solid #e5e7eb",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", gap: 2 }}>
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                bgcolor: "#FFF3D6",
                color: "#F4A000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PaidIcon />
            </Box>

            <Box>
              <Typography fontWeight={600} color="#833734">
                Commission Settings
              </Typography>
              <Typography fontSize={13} color="#4A5565">
                Configure tiered commission structure for brand affiliate
                referrals
              </Typography>
            </Box>
          </Box>

          <Switch
            checked={active}
            onChange={() => setActive(!active)}
            color="success"
          />
        </Box>

        {/* ACTIVE CONTENT */}
        {active && (
          <>
            {/* SUCCESS */}
            <Box
              sx={{
                mt: 3,
                p: 2,
                borderRadius: 2,
                bgcolor: "#ECFDF5",
                border: "2px solid #7BF1A8",
                display: "flex",
                gap: 1.5,
                alignItems: "center",
                color: "#0D542B",
              }}
            >
              <EmojiEventsIcon />
              <Typography fontSize={14}>
                <strong>Commission System Active</strong>
                <br />
                Brand Affiliates earn commission based on successful referrals.
              </Typography>
            </Box>

            {/* BASE COMMISSION */}
            <Box
              sx={{
                mt: 3,
                p: 3,
                borderRadius: 3,
                border: "2px solid #ff9800",
                bgcolor: "#FFF7ED",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <StarIcon sx={{ color: "#ff9800" }} />
                  <Box>
                    <Typography fontWeight={600} color="#833734">
                      Base Commission
                    </Typography>
                    <Typography fontSize={13} color="#4A5565">
                      Base commission percentage on each project referral
                    </Typography>
                  </Box>
                </Box>

                <Typography fontWeight={700} color="#ff9800">
                  10%
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Base Commission %"
                    defaultValue="10"
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Per Referral Bonus"
                    defaultValue="250"
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Max Referrals Per Month"
                    defaultValue="50"
                  />
                </Grid>
              </Grid>

              <Box
                sx={{
                  mt: 2,
                  p: 2,
                  bgcolor: "#fff",
                  borderRadius: 2,
                  border: "1px solid #E5E7EB",
                  fontSize: 13,
                }}
              >
                <strong>Example:</strong>
                <br />
                On a ₹1,00,000 project referral, base commission is
                <span style={{ color: "#16a34a", fontWeight: 600 }}>
                  {" "}
                  ₹10,000
                </span>{" "}
                and per referral bonus is ₹250
              </Box>
            </Box>

            {/* HOLDING */}
            <Box
              sx={{
                mt: 3,
                p: 3,
                borderRadius: 3,
                border: "2px solid #3B82F6",
                bgcolor: "#EFF6FF",
              }}
            >
              <Box sx={{ display: "flex", gap: 1.5, mb: 2 }}>
                <LockIcon sx={{ color: "#3B82F6" }} />
                <Box>
                  <Typography fontWeight={600} color="#833734">
                    Holding Amount & Payment Settings
                  </Typography>
                  <Typography fontSize={13} color="#4A5565">
                    Security deposit and payout configuration
                  </Typography>
                </Box>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Holding Amount %"
                    defaultValue="20"
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Holding Duration (Days)"
                    defaultValue="30"
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Minimum Payout Amount"
                    defaultValue="5000"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Payment Cycle"
                    placeholder="Monthly / Weekly"
                  />
                </Grid>
              </Grid>

              <Box
                sx={{
                  mt: 2,
                  p: 2,
                  borderRadius: 2,
                  bgcolor: "#E0F2FE",
                  border: "1px solid #8EC5FF",
                  fontSize: 13,
                  color: "#1C398E",
                }}
              >
                <strong>Holding Amount Explained:</strong>
                <br />
                20% of commission is held for 30 days as security.
                <br />
                <strong>Example:</strong> On ₹10,000 commission, ₹2,000 is held,
                ₹8,000 is paid immediately.
              </Box>
            </Box>

            {/* SAVE */}
            <Box sx={{ mt: 4, textAlign: "center" }}>
              <Button
                variant="contained"
                sx={{
                  px: 5,
                  py: 1.5,
                  borderRadius: 2,
                  fontSize: 16,
                  fontWeight: 600,
                  background: "linear-gradient(180deg,#22C55E,#16A34A)",
                }}
              >
                Save
              </Button>
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
};

export default CommissionSettings;
