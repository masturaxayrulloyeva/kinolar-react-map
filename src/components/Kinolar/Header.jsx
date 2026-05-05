import React from 'react'


function Header({ onSortLatest, onSortBest, onReset, onShowError}) {
  return (
    <>
        <header className='bg-gray-800 text-white px-3 py-3 sticky top-0'>
            <div className="flex justify-between m-auto max-w-7xl items-center">
                <h1 onClick={onReset} className='text-xl sm:text-2xl font-bold cursor-pointer select-none active:opacity-70'>Kinolar</h1>
                <nav className='flex gap-3 sm:gap-5 items-center text-xl font-mono'>
                    <button onClick={onSortBest}>Sara</button>
                    <button onClick={onSortLatest}>So'ngi</button>
                    <button onClick={onShowError} className='bg-white rounded px-4 py-2 text-gray-800 font-bold text-sm sm:text-base active:scale-95 transition-transform'>Ko'rish</button>
                </nav>
            </div>
        </header>
    </>
  )
}

export default Header