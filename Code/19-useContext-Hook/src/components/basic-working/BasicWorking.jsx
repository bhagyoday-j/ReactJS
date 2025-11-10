import { useContext, createContext } from "react";

const UserContext = createContext();

function Parent() { //Parent component

  return <Child></Child>
}

function Child() { //Child component

  const { name , role} = useContext(UserContext);

  return (
  <>
    <h1 style={{color:"blue"}}>Hello {name} in Child component, Role : {role}</h1>
    <GrandChild></GrandChild>
  </>
  )
}

function GrandChild() { //GrandChild component
  
  const { name } = useContext(UserContext);

  return <h1>Hello {name} in GrandChild component</h1>
}


function BasicWorking() { // Main component

  const user = { name:"Bhagyoday", role:"Admin"};

  return (
    <div>
      <UserContext.Provider value={user}>
        <Parent></Parent>
      </UserContext.Provider>
    </div>
  )
}

export default BasicWorking