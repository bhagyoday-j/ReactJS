import { useState } from "react"

function Student() {

  const [student, setStudent] = useState({
    name : "Bhagyoday",
    grade : "A",
    city : "Kopargaon"
  })

  const changeCity = () => {
    setStudent({...student, city: "Pune"})
  }

  return (
    <>
      <h1>Name : {student.name}</h1>
      <h1>Grade : {student.grade}</h1>
      <h1>City : {student.city}</h1>

      <button onClick={changeCity}>Change City</button>
    </>
  )
}

export default Student