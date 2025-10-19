import React, { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../Firebase";
import BinCard from "./BinCard";
import RoadMap from "./MapTab";
import { Box, Typography, Tabs, Tab } from "@mui/material";

const Dashboard = () => {
  const [bins, setBins] = useState({});
  const [tab, setTab] = useState(0);

  useEffect(() => {
    const binsRef = ref(database, "/");
    onValue(binsRef, (snapshot) => {
      const data = snapshot.val();

      // Real bin from Firebase
      const bin1 = {
        ...(data?.counts || { wet: 0, dry: 0 }),
        max: 100,
        location: [12.999794175486397, 80.27256258421866],
      };

      // Dummy bins with locations
      const bin2 = {
        wet: 25,
        dry: 75,
        max: 100,
        location: [13.008069516656581, 80.23498617837889],
      };

      const bin3 = {
        wet: 50,
        dry: 50,
        max: 100,
        location: [13.014543200213502, 80.23789446071589],
      };

      setBins({
        Bin1: bin1,
        Bin2: bin2,
        Bin3: bin3,
      });
    });
  }, []);

  // ✅ Convert bins into labeled waypoints
  const waypoints = Object.entries(bins).map(([binName, bin]) => ({
    name: binName, // e.g. "Bin1"
    location: bin.location, // e.g. [lat, lng]
  }));

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" mb={4}>
        Waste Segregation Dashboard
      </Typography>

      <Tabs value={tab} onChange={(e, newTab) => setTab(newTab)} sx={{ mb: 2 }}>
        <Tab label="DustBins List" />
        <Tab label="Collection Routes" />
      </Tabs>

      {tab === 0 && (
        <Box sx={{ display: "flex", flexWrap: "wrap" }}>
          {Object.keys(bins).map((binName) => (
            <BinCard
              key={binName}
              binName={binName}
              wet={bins[binName].wet}
              dry={bins[binName].dry}
              max={bins[binName].max}
            />
          ))}
        </Box>
      )}

      {/* ✅ Pass labeled waypoints to RoadMap */}
      {tab === 1 && waypoints.length > 0 && <RoadMap waypoints={waypoints} />}
    </Box>
  );
};

export default Dashboard;
