# Error Boundaries

-Some time if error occurs in one component complete website get white (White screen of death)
-To Avoid this react js have one method called Error Boundaries

-If any component have error then insted of that component we can show anothor html

with help of error boundaries we can handel following type of errors
-Rendering
-Lifecycle methods :- 1.Mount, 2.Update, 3.Unmount
-coustruction of child components

class ErrorBoundary extends Component {

}

<ErrorBoundary>
  <Header/>
</ErrorBoundary>

<ErrorBoundary>
  <Menu/>
</ErrorBoundary>

They DO NOT catch errors in :-
-Event handlers
-Asynchronous code (setTimeout, promises)
-Server-side rendering
-Errors thrown inside Error Boundary itself