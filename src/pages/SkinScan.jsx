import { useState } from "react";
import { Card, CardHeader, CardContent, Grid, Button, Stack, Typography, Chip } from "@mui/material";

export default function SkinScan() {
const [img, setImg] = useState(null);

function onPick(e) {
const f = e.target.files && e.target.files;
if (f) setImg(URL.createObjectURL(f));
}

return (
<Grid container spacing={3}>
<Grid item xs={12} md={6}>
<Card>
<CardHeader title="Upload a face image" />
<CardContent>
<input type="file" accept="image/*" onChange={onPick} />
{img && <img src={img} alt="preview" style={{ width: "100%", marginTop: 12, borderRadius: 8 }} />}
</CardContent>
</Card>
</Grid>
<Grid item xs={12} md={6}>
<Card>
<CardHeader title="Analysis (placeholder)" />
<CardContent>
<Stack spacing={1}>
<Chip label="Dryness: Moderate" color="secondary" />
<Chip label="Acne: Low" />
<Chip label="SPF needed: Yes" />
</Stack>
<Typography sx={{ mt: 2 }} variant="body2">
Hook this to /api/skin/scan later.
</Typography>
<Button variant="contained" sx={{ mt: 2 }}>Analyze</Button>
</CardContent>
</Card>
</Grid>
</Grid>
);
}