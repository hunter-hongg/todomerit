import { AppBar, Toolbar, Typography, Container, Box, Button, Card, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
function HomePage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [ok, setOk] = useState(false);
  useEffect(() => {
    axios.get("http://localhost:9005/api/status").then(response => {
      setStatus(response.data.status);
      setOk(true);
    }).catch(
      (error: unknown) => {
        console.error(error);
        setStatus("Error");
        setOk(false);
      }
    );
  }, []);
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" sx={{ backgroundColor: "#111111aa" }}>
        <Toolbar sx={{ display: "flex", alignItems: "center" }}>
          <Typography variant="h5" component="div" sx={{ fontWeight: "bold" }}>
            TodoMerit
          </Typography>
          <Typography variant="h6" component="div" sx={{ marginLeft: "auto" }}>
            Add merit to your todo app
          </Typography>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ flexGrow: 1, padding: "30px", backgroundColor: "#32363d" }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: "center", mt: 8, mb: 6 }}>
            <Typography variant="h2" component="h1" sx={{ fontWeight: "bold", mb: 2, color: "#ffffff" }}>
              Welcome to TodoMerit
            </Typography>
            <Typography variant="h6" sx={{ color: "#a0a0a0", mb: 4 }}>
              Track and manage your merit points with ease
            </Typography>
            <Card sx={{ mb: 4, bgcolor: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(10px)" }}>
              <CardContent>
                <Typography variant="h6" sx={{ color: ok ? "#4ade80" : "#f87171", mb: 1 }}>
                  Server Status
                </Typography>
                <Typography variant="h4" sx={{ color: ok ? "#4ade80" : "#f87171", fontWeight: "bold" }}>
                  {status || "Loading..."}
                </Typography>
              </CardContent>
            </Card>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6 }}>
            <Box sx={{ width: { xs: '100%', sm: '50%' } }}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => navigate("/history")}
                sx={{
                  py: 3,
                  fontSize: "1.25rem",
                  fontWeight: "bold",
                  backgroundColor: "#6366f1",
                  "&:hover": {
                    backgroundColor: "#4f46e5",
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 25px rgba(99, 102, 241, 0.4)"
                  },
                  transition: "all 0.3s ease-in-out",
                  borderRadius: 2
                }}
              >
                📊 View History
              </Button>
            </Box>
          </Box>
          <Box sx={{ mt: 6, textAlign: "center" }}>
            <Typography variant="body2" sx={{ color: "#606060" }}>
              © 2026 hunter-hongg. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default HomePage;