import React from "react";
import { Card, Typography, Box } from "@mui/material";

const BinCard = ({ binName, wet, dry, max }) => {
  const wetPercentage = Math.min(Math.round((wet / max) * 100), 100);
  const dryPercentage = Math.min(Math.round((dry / max) * 100), 100);

  return (
    <Card
      sx={{
        width: 150,
        height: 250,
        m: 2,
        p: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "#dcdcdcff",
        borderRadius: "20% 20% 5% 5%", // top rounded
        boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        position: "relative",
      }}
      className="transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-102"
    >
      {/* Lid */}
      <Box
        sx={{
          width: "100%",
          height: 20,
          backgroundColor: "#555",
          borderRadius: "17px 17px 0 0",
          mb: 1,
        }}
      />

      {/* Bin Name */}
      <Typography variant="h6" gutterBottom>
        {binName}
      </Typography>

      {/* Waste Bars */}
      <Box
        sx={{
          display: "flex",
          flex: 1,
          width: "80%",
          gap: 1,
        }}
      >
        <div className="w-full h-full flex flex-col items-center">
          {/* Wet Waste */}
          <Box
            sx={{
              width: "100%",
              height: "100%",
              position: "relative",
              borderRadius: "10px 10px 0 0",
              overflow: "hidden",
              border: "2px solid #2196f3",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                width: "100%",
                height: `${wetPercentage}%`,
                backgroundColor: "#2196f3",
                transition: "height 0.3s",
              }}
            />
            <Typography
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                fontWeight: "bold",
                color: "#000",
              }}
            >
              {wetPercentage}%
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ mt: 1 }}>
            Wet
          </Typography>
        </div>
        <div className="w-full h-full flex flex-col items-center">
          {/* Dry Waste */}
          <Box
            sx={{
              width: "100%",
              height: "100%",
              position: "relative",
              borderRadius: "10px 10px 0 0",
              overflow: "hidden",
              border: "2px solid #ff9800",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                width: "100%",
                height: `${dryPercentage}%`,
                backgroundColor: "#ff9800",
                transition: "height 0.3s",
              }}
            />
            <Typography
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                fontWeight: "bold",
                color: "#000",
              }}
            >
              {dryPercentage}%
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ mt: 1 }}>
            Dry
          </Typography>
        </div>
      </Box>
    </Card>
  );
};

export default BinCard;
