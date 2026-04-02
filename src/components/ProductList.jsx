import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import {
  Grid, Card, CardContent, CardActions,
  Typography, Button
} from "@mui/material";

const products = [
  { id: 1, name: "Smartphone",  price: 299.99 },
  { id: 2, name: "Tablet",      price: 449.99 },
  { id: 3, name: "Smartwatch",  price: 199.99 },
  { id: 4, name: "Laptop",      price: 999.99 },
  { id: 5, name: "Headphones",  price: 149.99 },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const isInCart = (id) =>
    cartItems.some((item) => item.id === id);

  return (
    <Grid container spacing={3}>
      {products.map((product) => (
        <Grid item xs={12} sm={6} md={4} key={product.id}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6">{product.name}</Typography>
              <Typography color="text.secondary">
                ${product.price}
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                variant="contained"
                fullWidth
                onClick={() => dispatch(addToCart(product))}
                disabled={isInCart(product.id)}
              >
                {isInCart(product.id) ? "Added" : "Add to Cart"}
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default ProductList;