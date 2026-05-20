import { useState } from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";
import Rating from "@mui/material/Rating";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import { useNavigate } from "react-router-dom";

export default function Movie({
  id,
  original_title,
  vote_average,
  overview,
  poster_path,
  backdrop_path,
  release_date,
  original_language,
  popularity,
  vote_count,
  onDelete,
}) {
  const navigate = useNavigate();
  const [detailsOpen, setDetailsOpen] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${original_title}"?`)) return;
    await fetch(`http://localhost:3001/movies/${id}`, { method: "DELETE" });
    onDelete(id);
  };

  const handleEdit = () => {
    navigate(`/update/${id}`);
  };

  const handleOpenDetails = () => {
    setDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setDetailsOpen(false);
  };

  return (
    <>
      <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <CardMedia sx={{ height: 140 }} image={poster_path} />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            onClick={handleOpenDetails}
            sx={{
              cursor: "pointer",
              fontWeight: "bold",
              "&:hover": {
                color: "primary.main",
                textDecoration: "underline",
              },
            }}
          >
            {original_title}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", mb: 1, gap: 1 }}>
            <Rating
              value={vote_average ? vote_average / 2 : 0}
              precision={0.5}
              readOnly
              size="small"
            />
            <Typography variant="body2" color="text.secondary">
              ({vote_average})
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {overview}
          </Typography>
        </CardContent>
        <CardActions sx={{ mt: "auto" }}>
          <Button
            color="primary"
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={handleEdit}
            size="small"
          >
            Edit
          </Button>
          <Button
            color="error"
            variant="outlined"
            startIcon={<DeleteIcon />}
            onClick={handleDelete}
            size="small"
          >
            Delete
          </Button>
        </CardActions>
      </Card>

      <Dialog
        open={detailsOpen}
        onClose={handleCloseDetails}
        maxWidth="sm"
        fullWidth
        scroll="paper"
        PaperProps={{
          sx: { borderRadius: 3, overflow: "hidden" },
        }}
      >
        <Box sx={{ position: "relative" }}>
          <CardMedia
            component="img"
            height="220"
            image={backdrop_path || poster_path}
            alt={original_title}
            sx={{ objectFit: "cover" }}
          />
          <IconButton
            onClick={handleCloseDetails}
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              color: "white",
              "&:hover": {
                backgroundColor: "rgba(0, 0, 0, 0.7)",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <DialogTitle sx={{ pb: 1, fontWeight: "bold" }}>
          {original_title}
        </DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Rating
                value={vote_average ? vote_average / 2 : 0}
                precision={0.1}
                readOnly
              />
              <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                {vote_average ? (vote_average / 2).toFixed(1) : 0} / 5
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ({vote_count} votes)
              </Typography>
            </Box>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              {release_date && (
                <Chip label={`Released: ${release_date}`} variant="outlined" />
              )}
              {original_language && (
                <Chip
                  label={`Language: ${original_language.toUpperCase()}`}
                  variant="outlined"
                />
              )}
              {popularity && (
                <Chip
                  label={`Popularity: ${Math.round(popularity)}`}
                  variant="outlined"
                />
              )}
            </Box>

            <Box>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
                Overview
              </Typography>
              <Typography variant="body1" sx={{ lineHeight: 1.6, color: "text.primary" }}>
                {overview}
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDetails} variant="contained" color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

