-In react when Parent component get render -> child component also get render
-When any changes is occure in Parent componet it get rerender due to this child component also get render and it consums cpu power of user devise.

e.g
  Parent  
  Child   ->  function Total(items) {
                ...Perform some calculation
                return Total;
              }
  
  now when parent renders child also get render dosen't matter is any changes in child or not. so useMemo memorize the calculation

# useMemo() -> memorizes values

const memoizedValue = useMemo(() => {
    //Perform an expensive computation here
    return someCalculatedValue;
  },
  [dependency1, dependency2, ...]
);

here dependency1,2 are state variables, probs
and if dependency arr is empty then the calculation performs only ones

-Improves performace
-Avoids unnecessary re-renders
-Reduces computation cost