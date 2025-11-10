JSX(JavaScript XML) -> Syntax Extension for JS -> Write HTML-like code inside JS.

#JavaScript
  const element = document.createElement("h1");
  element.textContent = "Hello, JS!";

#JSX
  const element = <h1>Hello, JS!</h1>;

#ReactJS
  const element = React.createElement('h1', null, 'Hello, react!');


Generally we write code in jsx but when we save the progam this jsx is converted into react code and this is done by Babel

#Some syntaxs =>

  const element = (
    <>
      <h1>Hello</h1>
      <p>This is a child element inside JSX</p>
    </>
  );

  -JavaScript Expressions -> write inside {}
    const name = "bhagyoday";
    const element = <h1>Hello, {name} !</h1>

  -CSS class Name
    const element =<div className="container"></div>;

  -Self-Closing Tags
    const imgElement = <img src="image.jpg" alt="Description"/>;

  -Attribute Naming in CamelCase
    const button = <button onClick={handleClick}>Click Me</button>;

Components ->
1)Functional Component
2)Class Component

1)Fuctional Component
  fuction Greating() {
    const name = "React";
    return <h1>Welcome to {name}!</h1>;
  };

  const Greeting = () => {
    const name = "React";
    return <h1>Welcome to {name}!</h1>;
  };

2)Class Component
  import React, { Component } from "react";

  class Greeting extends Component {
    render() {
      const name = "React";
      return <h1>Welcome to {name}!</h1>;
    }
  }

File Name : Componetname.jsx -> src

export default Componetname;






















