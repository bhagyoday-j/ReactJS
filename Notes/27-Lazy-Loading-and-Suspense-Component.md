# Lazy Loading 
Problems
-Initialy when we open any component of website all components get reander 
-its Increase initial loading time
-Bad Effect on Search Engine Ranking

React Lazy Loading -> Load components only when they are needed
-Faster initial load performance
-Improve Search Engine Ranking

Method    -> lazy()
Component -> <Suspense/> 🔃

-------------------------------------------------------
Without Lazy Loading

import Home from "./Home";
import Products form "./Products";

<Routers>
  <Route path="/" element={<Home/>}/>
  <Route path="/products" element={<Products/>}/>
</Routers>

-------------------------------------------------------
With Lazy Loading

const Home = lazy(() => import("./Home));
const Products = lazy(() => import("./Products"));

<Suspense fallback={<h2>Loading Page....</h2>}>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
  </Routes>
</Suspense>