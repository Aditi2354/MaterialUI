import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Button,
  Box
} from "@mui/material";
import { FavoriteBorder } from "@mui/icons-material";

const ProductCard = () => {
  return (
    <Card
      sx={{
        maxWidth: 280,
        borderRadius: 3,
        boxShadow: 3,
        transition: "0.3s",
        "&:hover": {
          boxShadow: 6,
          transform: "translateY(-5px)"
        }
      }}
    >
    
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          height="200"
          image="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
        />

      
        <IconButton
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            background: "#fff"
          }}
        >
          <FavoriteBorder />
        </IconButton>
      </Box>

      
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          Apple Watch Series
        </Typography>

        <Typography fontWeight="bold">
          Smart Watch for Men & Women
        </Typography>

       
        <Typography variant="body2">⭐ 4.5 (120)</Typography>

      
        <Box sx={{ display: "flex", gap: 1, alignItems: "center", mt: 1 }}>
          <Typography fontWeight="bold">₹2,999</Typography>
          <Typography
            sx={{ textDecoration: "line-through" }}
            color="text.secondary"
          >
            ₹5,999
          </Typography>
        </Box>

        
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2, borderRadius: 2 }}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;