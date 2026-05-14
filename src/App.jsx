import { BrowserRouter, Routes, Route } from "react-router-dom";
import BaseLayout from "./layouts/BaseLayout.jsx";
import HomePage from "./components/pages/HomePage.jsx";
import AboutUs from "./components/pages/AboutUs.jsx";
import OurProducts from "./components/pages/OurProducts.jsx";
import ThisProduct from "./components/pages/ThisProduct.jsx";
import NotFound from "./components/NotFound.jsx";
import { BudgetProv } from "./contexts/BudgetContext.jsx";

function App() {
  return (
    <BudgetProv>
      <BrowserRouter>
        <Routes>
          <Route element={<BaseLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/ourproducts" element={<OurProducts />} />
            <Route path="/product/:thisproductid" element={<ThisProduct />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BudgetProv>
  );
}

export default App;
