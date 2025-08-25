import { useMemo, useState } from "react";
import {
  Card, CardHeader, CardContent, Grid,
  TextField, List, ListItem, ListItemText,
  Button, Stack, Chip
} from "@mui/material";

const ALL = [
  { id: 1, title: "SQL for Analysts", tag: "data" },
  { id: 2, title: "Public Speaking", tag: "soft" },
  { id: 3, title: "React Basics", tag: "frontend" },
  { id: 4, title: "Time Management", tag: "soft" },
];

export default function Courses() {
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState([]);
  const [tag, setTag] = useState();

  const filtered = useMemo(
    () =>
      ALL.filter(
        (c) =>
          (!tag || c.tag === tag) &&
          c.title.toLowerCase().includes(q.toLowerCase())
      ),
    [q, tag]
  );

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <Card>
          <CardHeader title="Filters" />
          <CardContent>
            <Stack spacing={2}>
              <TextField
                label="Search"
                size="small"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              <Stack direction="row" spacing={1}>
                {["data", "frontend", "soft"].map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    color={tag === t ? "primary" : "default"}
                    onClick={() => setTag(tag === t ? undefined : t)}
                  />
                ))}
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={8}>
        <Card>
          <CardHeader title="Recommended courses" />
          <CardContent>
            <List>
              {filtered.map((c) => (
                <ListItem
                  key={c.id}
                  secondaryAction={
                    <Button
                      variant={picked.includes(c.id) ? "contained" : "outlined"}
                      onClick={() =>
                        setPicked((p) =>
                          p.includes(c.id)
                            ? p.filter((i) => i !== c.id)
                            : [...p, c.id]
                        )
                      }
                    >
                      {picked.includes(c.id) ? "Saved" : "Save"}
                    </Button>
                  }
                >
                  <ListItemText
                    primary={c.title}
                    secondary={`Tag: ${c.tag}`}
                  />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
