import React from 'react'

const App = () => {
  return (
    <div className='bg-gray-500 m-4 flex flex-wrap'>
      <h1 className='border-4 border-amber-600 text-2xl font-bold text-center w-auto h-auto m-10 p-10 '>App 1</h1>
      <h1 className='border-4 border-amber-600 text-2xl font-bold text-center w-auto h-auto m-10 p-10 '>App 2</h1>
      <h1 className='border-4 border-amber-600 text-2xl font-bold text-center w-auto h-auto m-10 p-10 block md:hidden'>App 3</h1>
      <div class="hidden md:block bg-amber-950 text-white rounded-md p-4 m-4">
          Visible on medium screens and larger
      </div>
      
    </div>
  )
} 

export default App
