import { Component } from "react";

class ErrorBoundary extends Component{ //ErrorBoundary inherite properties of Component class
   constructor(props){
      super(props); // If props want to also pass to parent class, or this will pass parameters of derive class to parent class
      this.state = { hasError: false, error: null, errorInfo: null } // We can define variable in class like this.variable_name
   }

   static getDerivedStateFromError(error){ // This is react method -> this get atomaticaly trigered when error occures
      return { hasError: true, error: error }
   }

   componentDidCatch(error, errorInfo){ // component Life cycle method
      console.log("ErrorBoundary caught an error:", error, errorInfo);// we can save error in database so we can track while user is using website which error he or she was facing
   }

   //Functional based componente return some jsx like this
   //Class based component also return some jsx with help of render() method
   render(){
      if(this.state.hasError){
         // return <h2>Something went wrong!</h2>;
         return (
            <div style={{ border: '1px solid red', background: "pink" , padding: '20px' }}>
               <h2>Oops! Something went wrong!</h2>
               <p>{this.props.fallback}</p>
               <p>{this.state.error.message}</p>
            </div>
         )
      }

      return this.props.children; //props consiste of complete component
   }
}

export default ErrorBoundary;