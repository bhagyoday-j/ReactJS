import React, { useState, useMemo } from 'react'

function Parent() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => ({name : "Bhagyoday", age : 20}), []);

  console.log("Parent rendered");

  return (
    <div>
      <h1>Parent Component </h1>
      <button onClick={() => setCount(count+1)}>Increase Count</button>
      <Child user={user}></Child>
    </div>
  )
}

//Child component -> if we create child component like this, when we increases count Parent and Child both get render
/*
function Child({user}) {
  console.log("Child Rendered");

  return (
    <div>
      <h3>User : {user.name}</h3>
    </div>
  )
}
*/

//Child component -> if we create child component like this, first time Parent and Child both get render but when we increases count only Parent rerenders
const Child = React.memo(({user}) => {
  console.log("Child Rendered");

  return (
    <div>
      <h3>User : {user.name}</h3>
    </div>
  )
})

export default Parent