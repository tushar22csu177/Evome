import { useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  ImageList,
  ImageListItem,
  Button,
  Stack,
  Chip
} from "@mui/material";

// Demo wardrobe items (placeholder images)
const ITEMS = new Array(12).fill(0).map((_, i) => ({
  id: i,
  src: `https://picsum.photos/seed/ward${i}/300/300`,
  type: i % 2 ? "top" : "bottom", // simple tag for later logic
}));

export default function Wardrobe() {
  const [look, setLook] = useState([]); // selected item IDs

  return (
    <Grid container spacing={3}>
      {/* Left: wardrobe thumbnails */}
      <Grid item xs={12} md={8}>
        <Card>
          <CardHeader title="Wardrobe" />
          <CardContent>
            <ImageList cols={4} gap={12}>
              {ITEMS.map((i) => (
                <ImageListItem
                  key={i.id}
                  onClick={() =>
                    setLook((l) =>
                      l.includes(i.id)
                        ? l.filter((x) => x !== i.id)
                        : [...l, i.id]
                    )
                  }
                  style={{
                    cursor: "pointer",
                    outline: look.includes(i.id) ? "2px solid #6C5CE7" : "none",
                    borderRadius: 8
                  }}
                >
                  <img src={i.src} alt={`garment ${i.id}`} />
                </ImageListItem>
              ))}
            </ImageList>
          </CardContent>
        </Card>
      </Grid>

      {/* Right: Outfit builder */}
      <Grid item xs={12} md={4}>
        <Card>
          <CardHeader title="Outfit builder" />
          <CardContent>
            <Stack spacing={1}>
              <Chip label={`Selected: ${look.length}`} />
              <Button
                variant="contained"
                disabled={look.length < 2}
                onClick={() => alert(`Generating outfit from: [${look.join(", ")}]`)}
              >
                Generate outfit
              </Button>
              <Button
                color="secondary"
                variant="outlined"
                disabled={look.length === 0}
                onClick={() => setLook([])}
              >
                Clear selection
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
