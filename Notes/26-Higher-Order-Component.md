# Higher-Order Component (HOC)

-Pass Component as input
-Returns a new enhanced component

It is mainly used for:
-Reusing logic
-Adding extra features
-Wrapping components with reusable code

Example
-Authentication / Protecte routes
-Role-based access control
-UI layout wrappers
-Error boundaries
-Logging and analytics
-Wrapping components with provides
-Managing component rendering conditions

-----------------------------

function Home() {
  return <h2>Home Page!</h2>
}

export default Home;

-----------------------------

function withLayout(WrappedComponent) {
  return function LayoutWrapper(props) { // optional use only if we have passed props in component
    return (
      <div>
        <header></header>
        <main>
          <WrappedComponent {...props}/>
        </main>
        <footer>©️2026</footer>
      </div>
    )
  }
}

-----------------------------

In main component

const HomeWithLayout = withLayout(Home);
<HomeWithLayout />