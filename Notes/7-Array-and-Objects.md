# Array

const fruits = ["Appli", "Banana", "Orange"];

  return(
    <ul>
    {
      fruits.map((fruit, index) => (
        <li>{fruit}</li>
      ))
    }
    </ul>
    
  );

# Object

const user = {
  firstName : "john",
  lastName : "Doe"
};

  return(
    <div>
      <p>First Name : {user.firstName}</p>
      <p>Last Name : {user.lastName}</p>
    </div>
  );