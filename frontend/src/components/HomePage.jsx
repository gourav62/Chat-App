import React from 'react'
import Sidebar from './sidebar'
import MessageContainer from './MessageContainer'

const HomePage = () => {
    return (
        <div className='flex h-[550px] w-full p-6 bg-white/10 rounded-2xl backdrop-blur-xl border border-white/20 shadow-xl'>
            <Sidebar />
            <MessageContainer />
        </div>

    )
}

export default HomePage