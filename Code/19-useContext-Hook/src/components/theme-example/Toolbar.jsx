import { useContext } from "react"
import ThemeButton from "./ThemeButton";
import ThemeContext from "./ThemeContext";

function Toolbar() {

  const {theme} = useContext(ThemeContext);

  return (
    <div style={{
      backgroundColor : theme === "light" ? "white" : "black",
      color : theme === "light" ? "black" : "white"
    }}>
      <h1>Hello i am toolbar</h1>
      <br></br>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae debitis, ipsam dolorem voluptatibus accusantium aperiam soluta, nesciunt corporis voluptates impedit quod hic voluptate officiis? Maxime, asperiores? Consequatur porro ad architecto!</p>
      <ThemeButton></ThemeButton>
    </div>
  )
}

export default Toolbar