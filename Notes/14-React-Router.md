# React Router

Routing : -
  when we change url of website only that component should be reload not hole page 
  https://www.website.com/about-us  ->  https://www.website.com/products
  is above case only <About/> component should change to <Product/> component not hole page

1) Install "react-router-dom" npm package
2) import { BrowserRouter, Routers, Route } from "react-router-dom";
3) function App() {
      return(
        <BrowserRouter> // it having its own memory to remember which page user was visited
          <Routes>
            <Route path="/about" element={<About/>}>
            <Route path="/contact" element={<Contact/>}>
          </Routes>
        </BrowserRouter>
      );
   }
   