import { useState } from "react";
import { Card, CardContent, CardHeader, Stack, Chip, Slider, Button, Grid } from "@mui/material";

const suggestions = [
{ id: "h1", text: "10‑min mobility" },
{ id: "h2", text: "SPF every morning" },
{ id: "h3", text: "15‑min walk after lunch" }
];

export default function HabitPlanner() {
const [picked, setPicked] = useState([]);
const [days, setDays] = useState(5);

return (
<Grid container spacing={3}>
<Grid item xs={12} md={7}>
<Card>
<CardHeader title="Suggested micro‑habits" />
<CardContent>
<Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
{suggestions.map(s => (
<Chip
key={s.id}
label={s.text}
color={picked.includes(s.id) ? "primary" : "default"}
onClick={() => setPicked(p => p.includes(s.id) ? p.filter(i => i !== s.id) : [...p, s.id])}
/>
))}
</Stack>
</CardContent>
</Card>
</Grid>
<Grid item xs={12} md={5}>
<Card>
<CardHeader title={`Days per week: ${days}`} />
<CardContent>
<Slider min={1} max={7} value={days} onChange={(_, v) => setDays(v)} />
<Button fullWidth variant="contained" sx={{ mt: 2 }}>
Create plan ({picked.length} habits)
</Button>
</CardContent>
</Card>
</Grid>
</Grid>
);
}