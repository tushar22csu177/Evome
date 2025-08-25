import { Grid, Card, CardContent, Typography, LinearProgress } from "@mui/material";

function Kpi({ title, value, sub }) {
return (
<Card>
<CardContent>
<Typography variant="overline" color="text.secondary">{title}</Typography>
<Typography variant="h4" sx={{ mt: .5 }}>{value}</Typography>
{sub && <Typography color="text.secondary" sx={{ mt: .5 }}>{sub}</Typography>}
</CardContent>
</Card>
);
}

export default function Dashboard() {
return (
<Grid container spacing={3}>
<Grid item xs={12}><Typography variant="h6" sx={{ mb: 2 }}>Welcome to Evome</Typography></Grid>
<Grid item xs={12} md={3}><Kpi title="Habit streak" value="7 days" sub="Up 2 this week" /></Grid>
<Grid item xs={12} md={3}><Kpi title="Steps" value="8,420" sub="Goal 10,000" /></Grid>
<Grid item xs={12} md={3}><Kpi title="Sleep" value="7.2 h" sub="Last night" /></Grid>
<Grid item xs={12} md={3}><Kpi title="Mood" value="🙂 Good" sub="From journal" /></Grid>
<Grid item xs={12}>
<Card><CardContent><Typography gutterBottom>Weekly progress</Typography><LinearProgress variant="determinate" value={62} /></CardContent></Card>
</Grid>
</Grid>
);
}