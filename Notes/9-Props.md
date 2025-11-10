<Hello/>                    -> <h1>Hello</h1>
<Hello name="Bhagyoday"/>   -> <h1>Hello Bhagyoday</h1>
<Hello name="world">        -> <h1>Hello world</h1>

in above example name is atribute -> in react we called it as *Props* -> Properties



# <Hello name="Bhagyoday" age={20}>

-1st way
  function Hello(props) {
    return(
      <div>
        <h2>Hello, {props.name} !</h1>
        <p>Age : {props.age}</p>
      </div>
    )
  };

-2nd way
  function Hello({name="defaultName", age="defaultAge"}) {
    return(
      <div>
        <h2>Hello, {name} !</h1>
        <p>Age : {age}</p>
      </div>
    )
  };

<Hello name="Bhagyoday" age={20}>
-we can pass -string -Number -Array -Object -Function inside name