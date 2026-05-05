// import React, { useState } from 'react'

// function Card() {
//     const [count,setCount] = useState(230)
//     const [bosildi, setBosildi] = useState(false)
//     function Like() {
//         if(!bosildi) {
//             setCount(count+1)
//             setBosildi(true)
//         }
//         else{
//             setCount(count-1)
//             setBosildi(false)
//         }
//     }
//   return (
//     <>
//         <div className='flex flex-column bg-gray-600 justify-center items-center h-screen '>
//             <div className="card w-80 h-100 bg-blue-950 rounded-xl relative">
//                 <h1 className='text-white text-3xl text-center font-'>Instagram</h1>
//                 <button className='flex flex-column text-white text-3xl absolut right-0' onClick={Like}>
//                     <span>{bosildi ? "❤️" : "🤍"}</span>
//                     <span>{count}</span>
//                 </button>
//             </div>
//         </div>
//     </>
//   )
// }

// export default Card