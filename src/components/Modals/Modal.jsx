// import React, { useState } from 'react'

// function Modal() {
//     const messages = [
//         "You're a CSS wizard! 🧙‍♂️",
//         "React master in training! 🚀",
//         "Don't worry, be API! 🐝",
//         "Is it a bug or a feature? 🤔"
//     ]
//     const randomMsg = messages[Math.floor(Math.random() * messages.length)]
//     const [open, setOpen] = useState(false)
//     function OpenModal() {
//         setOpen(true)
//     }
//     return (
//         <>
//             {/* Kirish */}
//             <div className="flex h-screen flex-col w-full justify-center items-center bg-gray-100  ">
//                 <h1 className='text-3xl font-extrabold text-[#1A265B] mb-4 tracking-tight text-center px-4'>Ready for the magic? ✨</h1>
//                 <button onClick={OpenModal} className='bg-[#1A265B] text-white px-6 py-2 rounded-lg font-medium 
//                  transform transition-all duration-300 hover:bg-[#283578] hover:scale-105 hover:shadow-lg text-2xl'>Modal</button>
//             </div>

//             {/* Modal */}
//             <div className={`h-full w-full bg-black/60 backdrop-blur-sm z-50 fixed inset-0 flex justify-center items-center ${open ? "flex" : "hidden"}`}>
//                 <div className="p-4 flex w-100 text-white bg-lime-600 rounded-xl mx-2">
//                     <div className="flex justify-between items-center bg-black w-full p-4 rounded-xl">
//                         <h1 className='text-xl'>{randomMsg}</h1>
//                         <button onClick={() => setOpen(false)} className='rotate-45 text-3xl text-red-600 active:scale-90 transition-all'>+</button>
//                     </div>
//                     <div className="">

//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }

// export default Modal