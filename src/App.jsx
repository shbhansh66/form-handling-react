import { useState } from "react"


const App = () => {

  const [title, setTitle] = useState('');

  function submitform(e){
   e.preventDefault()
    console.log("from submited by ",title)
  }

  function changeform(e){
    setTitle(e.target.value)
  }


  return (
    <div className=' h-screen w-full bg-gray-700 flex flex-col justify-center'>
      <form onSubmit={(e)=>{
        submitform(e)
      }} action="" className='w-1/3 h-1/3 bg-yellow-200 flex flex-col justify-center items-center '>
      <input value={title}  onChange={(e)=>{
        changeform(e);
      }} className='p-2 m-4 w-96 border-black border-2   text-black'  type="text" placeholder='Enter YOur Name' />

   
      <button className='p-2 m-4 w-36 text-white border-2 rounded-full  bg-green-500 drop-shadow-amber-500'>Submit</button>
   </form>
    </div>
  )
}

export default App
