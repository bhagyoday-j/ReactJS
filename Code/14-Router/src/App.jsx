import { BrowserRouter, Routes, Route, Link, useParams} from 'react-router-dom'
import Home from './Home';
import Contact from './Contact';
import About from './About';
import Products from './Products'
import Laptop from './Laptop'
import Phone from './Phone'


function App() {

  function User() { //component inside App->main component
    console.log(useParams())
    const { id } = useParams()
    return <h1>User Profile for ID : {id}</h1>
  }

  function NotFound() {
    return <h2>404 Page not found</h2>
  }

  return (
    <>
      <BrowserRouter>
      <h1>React Router Example</h1>

      <a href='/'>Home</a> | 
      <a href='/about'>About</a> | 
      {/* We can use <a></a> or <Link></Link> Tags */}
      <nav>
        <Link to='/contact'>Contact</Link> | 
        <Link to='/user/10'>User</Link> |
        <Link to='/products'>Products</Link>
      </nav>
      
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/user/:id' element={<User />}/>
          <Route path='/products' element={<Products />}>
            <Route path='phone' element={<Phone/>} />
            <Route path='laptop' element={<Laptop/>} />
          </Route>
          <Route path='*' element={<NotFound/>}/> 
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
