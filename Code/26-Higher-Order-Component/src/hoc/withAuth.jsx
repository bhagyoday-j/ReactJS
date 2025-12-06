

function withAuth(WrappedComponent) {
  return function Protected(props){
    const isLoggedIn = false;

    if(!isLoggedIn) return <h1>Please login to continue......</h1>

    return <WrappedComponent {...props}></WrappedComponent>
    
  }
}

export default withAuth