When we use if-else in components to return html based on condition then it is called as conditiona rendering

if(condition) {
  return "<h1>Hello</h1>"
} else {
  return "<p>Bye</p>"
}

--------------------------------
function Hello() { 
  const isLoggedIn = true;

  return (
    <div>
      {isLoggedIn ? <h1>Welcome</h1> : <h2>Please login</h2>}
    </div>
  )
}

--------------------------------
<div>
  {hasMessage && <p>You have new message</p>}  //-> if hasMessage is true then <p> will print
</div>

--------------------------------

<h1 className={isVisible ? "visible" : "unvisible"}>Hello</h1>