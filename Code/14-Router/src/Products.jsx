import { Link, Outlet } from "react-router-dom"

export default function Products() {
  return (
    <>
     <h1>products Page</h1>
     <nav>
      <Link to='phone'>Phone</Link>  |
      <Link to='laptop'>Loptop</Link>
     </nav>

     <Outlet/>
    </>
  )
}