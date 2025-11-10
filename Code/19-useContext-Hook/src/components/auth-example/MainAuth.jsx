import NavBar from "./Navbar"
import { AuthProvider } from "./AuthContext"

function MainAuth() {
  return (
    <div>
      <AuthProvider>
        <NavBar></NavBar> {/* Children */}
      </AuthProvider>
    </div>
  )
}

export default MainAuth