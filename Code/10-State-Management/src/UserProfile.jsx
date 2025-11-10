import { useState } from "react"

function UserProfile() {

  const [name, setName] = useState("Guest")
  const [age, setAge] = useState(18);

  return (
    <>
      <h1>Name : {name}</h1>
      <h1>Age : {age}</h1>

      <button onClick={() => setName("Bhagyoday")}>Change Name</button>
      <button onClick={() => setAge(age+1)}>Change Age</button>
    </>
  )
}

export default UserProfile