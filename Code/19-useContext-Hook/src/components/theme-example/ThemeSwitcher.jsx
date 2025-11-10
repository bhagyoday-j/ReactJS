import { useState } from "react"
import Toolbar from "./Toolbar";
import ThemeContext from "./ThemeContext";

function ThemeSwitcher() {

  const [theme, setTheme] = useState();

  return (
    <>
      <ThemeContext.Provider value={{theme, setTheme}}>
        <Toolbar></Toolbar>
      </ThemeContext.Provider>
    </>
  )
}

export default ThemeSwitcher