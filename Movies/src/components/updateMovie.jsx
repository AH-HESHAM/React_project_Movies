import { useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import SaveIcon from "@mui/icons-material/Save";

export default function UpdateMovie() {
  const movie = useLoaderData();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    original_title: movie.original_title ?? "",
    overview: movie.overview ?? "",
    poster_path: movie.poster_path ?? "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:3001/movies/${movie.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    navigate("/");
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 4, px: 2 }}>
      <Typography color="primary" variant="h5" gutterBottom>
        Update Movie
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <TextField
          label="Title"
          name="original_title"
          value={form.original_title}
          onChange={handleChange}
          required
          fullWidth
        />
        <TextField
          label="Description"
          name="overview"
          value={form.overview}
          onChange={handleChange}
          required
          fullWidth
          multiline
          rows={4}
        />
        <TextField
          label="Image URL"
          name="poster_path"
          value={form.poster_path}
          onChange={handleChange}
          fullWidth
        />

        {form.poster_path && (
          <Box
            component="img"
            src={form.poster_path}
            alt="preview"
            sx={{ width: "100%", maxHeight: 200, objectFit: "cover", borderRadius: 1 }}
          />
        )}

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button type="submit" variant="contained" startIcon={<SaveIcon />}>
            Save Changes
          </Button>
          <Button variant="outlined" onClick={() => navigate("/")}>
            Cancel
          </Button>
        </Box>
      </Box>
    </Box>
  );
}