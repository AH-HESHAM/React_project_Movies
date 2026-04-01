import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

export default function Movie({ id, original_title, vote_average, overview, poster_path, onDelete }) {
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${original_title}"?`)) return;
    await fetch(`http://localhost:3001/movies/${id}`, { method: "DELETE" });
    onDelete(id);
  };

  const handleEdit = () => {
    navigate(`/update/${id}`);
  };

  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia sx={{ height: 140 }} image={poster_path} />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {original_title}
        </Typography>
        <Typography gutterBottom variant="h6" component="div">
          {vote_average}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {overview}
        </Typography>
      </CardContent>
      <CardActions>
        <Button color="primary" variant="outlined" startIcon={<EditIcon />} onClick={handleEdit}>
          Edit
        </Button>
        <Button color="error" variant="outlined" startIcon={<DeleteIcon />} onClick={handleDelete}>
          Delete
        </Button>
      </CardActions>
    </Card>
  );
}