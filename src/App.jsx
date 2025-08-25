import { ThemeProvider, CssBaseline, Box, AppBar, Toolbar, Typography, Drawer, List, ListItemButton, ListItemText, Container } from "@mui/material";
import { theme } from "./theme";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import HabitPlanner from "./pages/HabitPlanner.jsx";
import Fitness from "./pages/Fitness.jsx";
import Journal from "./pages/Journal.jsx";
import Wardrobe from "./pages/Wardrobe.jsx";
import Courses from "./pages/Courses.jsx";
import SkinScan from "./pages/SkinScan.jsx";

const menu = [
{ label: "Dashboard", path: "/" },
{ label: "Habit Planner", path: "/habits" },
{ label: "Fitness", path: "/fitness" },
{ label: "Journal", path: "/journal" },
{ label: "Courses", path: "/courses" },
{ label: "Skin Scan", path: "/skin" },
{ label: "Wardrobe", path: "/wardrobe" }
];

function Sidebar() {
const nav = useNavigate();
const loc = useLocation();
return (
<Drawer variant="permanent" sx={{ width: 220, "& .MuiDrawer-paper": { width: 220 } }}>
<Toolbar />
<List>
{menu.map(m => (
<ListItemButton key={m.path} selected={loc.pathname === m.path} onClick={() => nav(m.path)}>
<ListItemText primary={m.label} />
</ListItemButton>
))}
</List>
</Drawer>
);
}

export default function App() {
return (
<ThemeProvider theme={theme}>
<CssBaseline />
<AppBar position="fixed" elevation={0}>
<Toolbar>
<Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: .5 }}>
Evo<span style={{ color: "#6C5CE7" }}>me</span>
</Typography>
</Toolbar>
</AppBar>
<Sidebar />
<Box component="main" sx={{ ml: "220px" }}>
<Toolbar />
<Container sx={{ py: 3 }} maxWidth="lg">
<Routes>
<Route path="/" element={<Dashboard />} />
<Route path="/habits" element={<HabitPlanner />} />
<Route path="/fitness" element={<Fitness />} />
<Route path="/journal" element={<Journal />} />
<Route path="/courses" element={<Courses />} />
<Route path="/skin" element={<SkinScan />} />
<Route path="/wardrobe" element={<Wardrobe />} />
</Routes>
</Container>
</Box>
</ThemeProvider>
);
}