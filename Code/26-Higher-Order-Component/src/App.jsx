import Dashboard from "./Dashboard";
import Greeting from "./Greeting"
import GreetingWithStyle from "./GreetingWithStyle"
import PostListWithData from "./PostListWithData"
import withAuth from "./hoc/withAuth"

const ProtectedDashboard = withAuth(Dashboard);

function App() {

  return (
    <>
      <Greeting name="Bhagyoday"></Greeting>
      <GreetingWithStyle name="Bhagyoday"></GreetingWithStyle>
      <ProtectedDashboard></ProtectedDashboard>
      <PostListWithData></PostListWithData>
    </>
  )
}

export default App
