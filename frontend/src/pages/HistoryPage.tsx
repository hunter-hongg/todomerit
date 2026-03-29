import { AppBar, Toolbar, Typography, Container, Box, List, ListItem, ListItemText, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function HistoryPage() {
  const navigate = useNavigate();
  type MeritHistory = {
    id: number;
    reason: string;
    is_add: boolean;
    change_merit: number;
  };
  const [histories, setHistories] = useState<MeritHistory[]>([]);
  useEffect(() => {
    axios.get("http://localhost:9005/api/merit/history").then(response => {
      setHistories(response.data);
    }).catch(
      (error: unknown) => {
        console.error(error);
        setHistories([]);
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
          <Button
            color="inherit"
            onClick={() => navigate("/")}
            sx={{ marginLeft: "auto", mr: 2 }}
          >
            ← Back to Home
          </Button>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ flexGrow: 1, padding: "30px", backgroundColor: "#32363d" }}>
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ color: "#ffffff", mb: 4, fontWeight: "bold" }}>
            Merit History
          </Typography>
          <List sx={{ 
            bgcolor: 'rgba(255, 255, 255, 0.05)', 
            borderRadius: 2, 
            overflow: 'hidden',
            '& .MuiListItem-root': {
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              '&:last-child': {
                borderBottom: 'none'
              }
            }
          }}>
            {histories.map((item, index) => (
              <ListItem 
                key={item.id || index} 
                sx={{
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.08)',
                    cursor: 'pointer'
                  },
                  transition: 'background-color 0.2s ease-in-out',
                  py: 2
                }}
              >
                <ListItemText 
                  primary={item.reason} 
                  secondary={`${item.is_add ? "Added" : "Removed"} ${item.change_merit} points`}
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontWeight: 600,
                      color: '#ffffff',
                      fontSize: '1.125rem',
                      lineHeight: 1.4
                    },
                    '& .MuiListItemText-secondary': {
                      fontSize: '0.875rem',
                      color: item.is_add ? '#4ade80' : '#f87171',
                      lineHeight: 1.3,
                      fontWeight: 500
                    }
                  }}
                />
              </ListItem>
            ))}
            {histories.length === 0 && (
              <ListItem>
                <ListItemText 
                  primary="No history records found" 
                  sx={{
                    '& .MuiListItemText-primary': {
                      color: '#a0a0a0',
                      textAlign: 'center'
                    }
                  }}
                />
              </ListItem>
            )}
          </List>
        </Container>
      </Box>
    </Box>
  );
}

export default HistoryPage;