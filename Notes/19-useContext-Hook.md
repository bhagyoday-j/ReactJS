-useState() -> Local State Management
-useContext() -> Global State Management

# Probs Drilling

Parent      -> <Child name="text"/>
Child       -> <GrandChild name="{name}"/>
GrandChild  -> <GreatGrandChild name="{name}"/>
GrandGrandChild -> return <h2>Hello, {name} </h2>

# useContext()
-Avoids Prop Drilling
-Global State Management
-Simplifies Access to Shared Data

1) Creating the Context   -> creatContext
    const UserContext = creatContext();

2) Providing the Context  -> Provider
    return (
      <UserContext.Provider value="Bhagyoday">
        <Child />
      </UserContex.Provider>
    );

    Now all subcompnents of Child can access value "Bhagyoday"

3) Consuming the Context  -> useContext
    const user = useContext(UserContext);
    return <p>Hello {name}</p>

Use Case of useContext()

-Theme switching (light/dark mode)
-Authentication / User data
-Language / Locale settings
-Sharing data across deeply nested components