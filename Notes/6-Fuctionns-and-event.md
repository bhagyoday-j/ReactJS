# component with name Test

function Test() {
  function getName() {
    return "YahyBaba";
  }

  return <h1>Hello {getName()}</h1>
}

export default Test;

----------------------------

function Test() {

  const getName = (name) => {
    return name;
  }

  function handleClick() {
    alert("Button was clicked !")
  }

  const handleInput = (event) => {
    console.clear()
    console.log("value : ", event.target.value)
  }

  const name = "Bhagyoday"

  const handleMouseOver = () => console.log("Mouse is over the text !")
  const handleDoubleClick = () => console.log("text double clicked !")

  return (
    <>
      <h1>Hello {getName(name)}</h1>
      <p onMouseOver={handleMouseOver} onDoubleclick={handleDoubleClick}></p>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={() => alert("Hello from inline function !")}>Click Me</button>
      <br />
      <input type="text" onChange={handleInput} placeholder="Type Somthing" />
      <>
    </>
  )
}

export default Test;