import {useState}from "react";
function App(){
  const [count,setCount]=useState(0);
  const increment=():void=>{
    setCount(count+1); // This will cause a type error because count is expected to be a number
};
  return (
    <div>
      <h1>React + TypeScript - 2500080020 - M. Mokshagna</h1>
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
export default App;