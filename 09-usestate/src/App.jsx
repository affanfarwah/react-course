import React, {useState} from 'react'
import { use } from 'react'

const App = () => {
  // let a = 20;

  // return (
  //   <div>
  //     <h1>Value of A is {a}</h1>
  //     <button onClick={function() {
  //       console.log(a);
  //       a++;
  //       console.log(a);
  //     }}>Click me</button>
  //   </div>
  // )

  //using usestate
  // let [num, setnum] = useState(10);
  // return (
  //   <div>
  //     <h1>Value of A is {num}</h1>
  //     <button onClick={function() {
  //       setnum(num + 1);
  //       console.log({num});
  //     }}>Click me</button>
  //   </div>
  // )


  // let [num, setNum] = useState(0);


  // return (
  //   <div>
  //     <h1>{num}</h1>
  //     <button onClick={function() {setNum(num+1)}}>Increase</button>
  //     <button onClick={function() {setNum(num-1)}}>Decrease</button>
  //   </div>
  // )

  
  const [user, setUser] = useState({name: "John", age: 30});
  
  function changeUser() {
    //destrcuting of object and creating new object
    // newUser = {...user};
    // newUser.name = "Jane";
    // newUser.age = 25;
    // setUser(newUser);
    //or we can use prevUser to get the previous state and update it
    setUser(prevUser => ({...prevUser, name: "Jane", age: 25}));
  }
  
  //batch Updates in react
  const [num, setNum] = useState(10);
  return (
    <div>
      <h1>{num}</h1>
      <button onClick = {function() {
            //num is 10 and we are updating it 3 times but react will batch the updates and only the last update will be applied so the final value of num will be 11 instead of 13.
        // setNum(num+1);
        // setNum(num+1);
        // setNum(num+1);
            // we are using prev state to update the state because react batches the updates and 
            // if we use num+1 it will not work as expected because react will batch the updates and 
            // only the last update will be applied. so we need to use prev state to get the previous state and update it.
        setNum(prev => (prev+1));
        setNum(prev => (prev+1));


      }}>Click</button>
    </div>
  )
}

export default App
