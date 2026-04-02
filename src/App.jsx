import { useState } from "react";
import { Container, Tabs, Tab, Box } from "@mui/material";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [tab, setTab] = useState(0);

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Tabs value={tab} onChange={(e, v) => setTab(v)} centered>
        <Tab label="Products" />
        <Tab label="Cart" />
      </Tabs>
      <Box sx={{ mt: 3 }}>
        {tab === 0 ? <ProductList /> : <Cart />}
      </Box>
    </Container>
  );
}

export default App;