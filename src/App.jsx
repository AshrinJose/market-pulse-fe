import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  Typography,
  Container,
  Grid,
  CircularProgress,
  Box,
} from "@mui/material";

// npm run dev
//https://www.alphavantage.co/documentation/#gold-silver-spot

const PriceCard = ({ title, price, color, icon }) => {
  return (
    <Card
      elevation={6}
      sx={{
        borderRadius: 4,
        transition: "0.3s",
        "&:hover": { transform: "translateY(-4px)" },
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" mb={1}>
          <Typography fontSize="1.8rem" mr={1}>
            {icon}
          </Typography>
          <Typography variant="h6">{title}</Typography>
        </Box>

        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{ color }}
        >
          {price ? `$${price}` : "--"}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default function App() {
  const [prices, setPrices] = useState({ gold: null, silver: null });
  const [updatedAt, setUpdatedAt] = useState(null);
  const firstLoad = useRef(true);

  const fetchPrices = async () => {
    try {
      console.log("fetchPrices")
      // Replace this URL with your real API endpoint
      const res = await fetch("http://localhost:8080/api/prices/commodities");
      const data = await res.json();

      setPrices({ gold: data.gold, silver: data.silver });
      setUpdatedAt(data.updatedAt);
    } catch (err) {
      console.error("Failed to fetch prices", err);
    }
  };

  useEffect(() => {
    if(firstLoad.current){
      fetchPrices();
      firstLoad.current = false;
    }
   
   // const interval = setInterval(fetchPrices, 30000); // refresh every 30s
    //return () => clearInterval(interval);
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
    {/* Header */}
    <Box
      sx={{
        textAlign: "center",
        mb: 5,
        p: 3,
        borderRadius: 3,
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        color: "white",
      }}
    >
      <Typography variant="h4" fontWeight="bold">
        MarketPulse
      </Typography>
      <Typography variant="subtitle1" sx={{ opacity: 0.85 }}>
        Live Gold & Silver Prices
      </Typography>
    </Box>

    {/* Price Cards */}
    <Grid container spacing={4} justifyContent="center">
      <Grid item xs={12} md={6}>
        <PriceCard
          title="Gold (USD / oz)"
          price={prices.gold}
          color="#D4AF37" // gold
          icon="🟡"
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <PriceCard
          title="Silver (USD / oz)"
          price={prices.silver}
          color="#C0C0C0" // silver
          icon="⚪"
        />
      </Grid>
    </Grid>

    {/* Updated time */}
    {updatedAt && (
      <Box textAlign="center" mt={4}>
        <Chip
          label={`Last updated: ${new Date(updatedAt).toLocaleTimeString()}`}
          variant="outlined"
          color="primary"
        />
      </Box>
    )}
  </Container>

  );
}
