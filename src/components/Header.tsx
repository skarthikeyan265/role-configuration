import { Box, Typography, Button } from "@mui/material";
import { settingsIcon, saveIcon } from "../assets";

interface HeaderProps {
  onSave: () => void;
}

const Header = ({ onSave }: HeaderProps) => {
  return (
    <Box
      sx={{
        p: 2,
        bgcolor: "#fff",
        borderRadius: 3,
        boxShadow: "0 6px 18px #0000001f",
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        alignItems: "center",
        gap: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box
          sx={{
            width: 46,
            height: 46,
            borderRadius: 2,
            bgcolor: "#7a2d2d",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img src={settingsIcon} alt="Settings" width={24} />
        </Box>

        <Box>
          <Typography fontWeight={600} color="#5a1f1f">
            Role Configuration
          </Typography>
          <Typography fontSize={13} color="#6b7280">
            Configure detailed settings for each role
          </Typography>
        </Box>
      </Box>

      <Button
        onClick={onSave}
        variant="contained"
        sx={{
          bgcolor: "#22c55e",
          "&:hover": { bgcolor: "#16a34a" },
          textTransform: "none",
          px: 3,
          height: 48,
          borderRadius: 2,
          width: { xs: "100%", sm: 250 },
        }}
      >
        <img src={saveIcon} alt="save" width={20} />
        &nbsp; Save All Changes
      </Button>
    </Box>
  );
};

export default Header;
