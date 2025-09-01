import React, { useState } from "react";
import { TextField, Button, Card, Typography } from "@mui/material";
import API from "../api";
import logger from "./LoggerMiddleware";

export default function UrlShortenerPage() {
  const [urls, setUrls] = useState([{ longUrl: "", validity: "", shortcode: "" }]);
  const [results, setResults] = useState([]);

  const handleChange = (i, e) => {
    const newUrls = [...urls];
    newUrls[i][e.target.name] = e.target.value;
    setUrls(newUrls);
  };

  const handleSubmit = async () => {
    try {
      const res = await Promise.all(
        urls.map((u) =>
          API.post("/shorten", {
            longUrl: u.longUrl,
            validity: u.validity || 30,
            shortcode: u.shortcode || null,
          })
        )
      );
      setResults(res.map((r) => r.data));
      logger("URLs shortened successfully");
    } catch (err) {
      logger("Error shortening URL: " + err.message);
    }
  };

  return (
    <Card sx={{ p: 3, m: 2 }}>
      <Typography variant="h5">URL Shortener</Typography>
      {urls.map((u, i) => (
        <div key={i}>
          <TextField label="Long URL" name="longUrl" onChange={(e) => handleChange(i, e)} fullWidth sx={{ m: 1 }} />
          <TextField label="Validity (minutes)" name="validity" onChange={(e) => handleChange(i, e)} sx={{ m: 1 }} />
          <TextField label="Custom Shortcode" name="shortcode" onChange={(e) => handleChange(i, e)} sx={{ m: 1 }} />
        </div>
      ))}
      <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
      {results.map((r, i) => (
        <Typography key={i}>Short URL: <a href={r.shortUrl}>{r.shortUrl}</a> (expires: {r.expiresAt})</Typography>
      ))}
    </Card>
  );
}
