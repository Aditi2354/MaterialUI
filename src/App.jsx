
import './App.css'
import { Grid } from "@mui/material";
import ProductCard from './components/Card';
function App() {
  return (
    <Grid container spacing={3}>
      {[1, 2, 3, 4,5,6].map((item) => (
        <Grid item key={item}>
          <ProductCard />
        </Grid>
      ))}
    </Grid>
  );
}
export default App
