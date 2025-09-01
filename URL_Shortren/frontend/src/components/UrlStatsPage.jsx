import React, { useState } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import API from "../api";

export default function UrlStatsPage() {
  const [code, setCode] = useState("");
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    const res = await API.get(`/stats/${code}`);
    setStats(res.data);
  };

  return (
    <Card sx={{ p: 3, m: 2 }}>
      <Typography variant="h5">URL Statistics</Typography>
      <TextField label="Shortcode" value={code} onChange={(e) => setCode(e.target.value)} sx={{ m: 1 }} />
      <Button variant="contained" onClick={fetchStats}>Get Stats</Button>
      {stats && (
        <div>
          <Typography>Original URL: {stats.longUrl}</Typography>
          <Typography>Clicks: {stats.clicks.length}</Typography>
          {stats.clicks.map((c, i) => (
            <Typography key={i}>Click: {c.timestamp} - {c.source} - {c.location}</Typography>
          ))}
        </div>
      )}
    </Card>
  );
}
