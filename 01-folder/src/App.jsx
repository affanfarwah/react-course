// function App(){
//   return 'hello'
// }

// export default App

import React from 'react'

const App = () => {
  return (
    <div>
      <h1>App hey guys</h1>
    </div>
  )
}

//use of fragments for returning multiple elements without adding one extra div to the DOM
export const App2 = () => {
  return (
    <>
      <div id="dad">
        <h1>App hey guys, child 1</h1>
        <h2>App hey guys, child 2</h2>
      </div>
      <div id="chacha">
        <h1>chacha hey guys, child 3</h1>
      </div>
      
    </>
  )
}
export default App
