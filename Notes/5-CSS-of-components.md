# Normal CSS            ->  JSX css

-font-size:30px           fontSize:30 or fontSize:"30px"
-background-color:red     backgroundColor:"red"  

# Inline css

function Test() {
  const headingStyle = {
    color:"green",
    fontSize:"30px"
  }

  return <h1 style={headingStyle}>Hello</h1>  //OR <h1 style={{color:"red",fontSize:"30px"}}>Hello</h1>
}

# External css

App.css -> we can do normal css here 
App.jsx -> Need to import App.css in App.jsx 

# Let React having one main component App.jsx and some other components Hello.jsx and Bye.jsx also having App.css, Hello.css and Bye.css

1)If Bye.css import in Bye.jsx and <Bye> and <Hello> use in App.jsx , Hello component also can access Bye.css not matter is it imported in Hello.jsx becaues When <Bye> is load Bye.css also loads in App.jsx

2)If App.css import in App.jsx now what ever component used in App.jsx they can access App.css

# To avoid all above and to add separet css for each component we will to following things

Bye.css -> Bye.module.css

inside Bye.jsx
-import styles from "./Bye.module.css"
-className={styles.nameofclass}

