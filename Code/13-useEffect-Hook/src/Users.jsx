import { useState, useEffect } from 'react'

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users') 
      .then(response => response.json())
      .catch(json => setUsers(json))
  }, [])

  return (
    <div>
      <h2>User List</h2>
      {users.map((u) => (
        <li key={u.id}>{u.name} - {u.id}</li>
      ))}
    </div>
  )
}

export default Users