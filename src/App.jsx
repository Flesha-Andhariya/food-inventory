/*import { BrowserRouter, Routes, Route } from "react-router-dom";
import Food from "./food-inventory/food";

function App() {
  return (
    <BrowserRouter basename="/food-inventory">
     <Routes>
        <Route path="/" element={<Food />} />
        <Route path="/food/:id" element={<Food />} />
        <Route path="/add-blog" element={<Food />} />
        <Route path="/menu" element={<Food />} />
        <Route path="/edit/:id" element={<Food />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;*/


import { BrowserRouter, Routes, Route } from "react-router-dom";

import Food from "./food-inventory/food";
import AddBlog from "./food-inventory/AddBlog";
import MenuList from "./food-inventory/MenuList";
import SingleFood from "./food-inventory/SingleFood";
import EditFood from "./food-inventory/EditFood";

function App() {
  return (
    <BrowserRouter basename="/food-inventory">
      <Routes>
        <Route path="/" element={<Food />}>
          <Route path="add-blog" element={<AddBlog />} />
          <Route path="menu" element={<MenuList />} />
          <Route path="food/:id" element={<SingleFood />} />
          <Route path="edit/:id" element={<EditFood />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;