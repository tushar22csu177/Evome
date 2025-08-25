import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
palette: {
mode: "dark",
primary: { main: "#6C5CE7" }, // Evome accent
background: { default: "#0f1115", paper: "#151923" }
},
shape: { borderRadius: 10 },
typography: {
fontFamily: "'Inter', system-ui, -apple-system, Arial, sans-serif"
}
});