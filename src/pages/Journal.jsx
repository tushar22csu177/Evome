import { useState } from "react";
import { Card, CardHeader, CardContent, Grid, TextField, Button, Stack, Chip, Typography } from "@mui/material";
import Sentiment from "sentiment";
const analyzer = new Sentiment();

export default function Journal() {
const [text, setText] = useState("");
const score = text ? analyzer.analyze(text).score : 0;

return (
<Grid container spacing={3}>
<Grid item xs={12} md={8}>
<Card>
<CardHeader title="Journal" />
<CardContent>
<Stack spacing={2}>
<TextField multiline minRows={6} fullWidth placeholder="Write your thoughts..." value={text} onChange={e=>setText(e.target.value)} />
<Button variant="contained">Save</Button>
</Stack>
</CardContent>
</Card>
</Grid>
<Grid item xs={12} md={4}>
<Card>
<CardHeader title="Mood preview" />
<CardContent>
<Typography color="text.secondary">Auto sentiment (local)</Typography>
<Chip sx={{ mt:1 }} color={score>0?"success":score<0?"error":"default"} label={`Score: ${score}`} />
<Typography sx={{ mt:2 }} variant="body2">This preview updates as text is typed. Hook to API later if needed.</Typography>
</CardContent>
</Card>
</Grid>
</Grid>
);
}