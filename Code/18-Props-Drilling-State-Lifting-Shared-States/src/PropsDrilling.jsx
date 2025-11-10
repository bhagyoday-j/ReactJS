function Parent() { //Parent component
  const userName = "Bhagyoday";
  
  return(
    <Child name={userName}></Child>
  )
}

function Child({ name }) { //Child component
  return(
    <GrandChild name={name}></GrandChild>
  )
}

function GrandChild({ name }) { //GrandChild component
  return(
    <h1>Username : {name} !</h1>
  )
}

function PropsDrilling() {
  return (
    <>
      <h1>Props Drilling</h1>
      <Parent></Parent>
    </>
  )
}

export default PropsDrilling