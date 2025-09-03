import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedUser } from '../redux/userSlice';

const OtherUser = ({ user }) => {
    const dispatch = useDispatch();
    const { selectedUser, onlineUsers } = useSelector(store => store.user);
    const isOnline = onlineUsers.includes(user._id);
    const selectedUserHandler = (user) => {
        dispatch(setSelectedUser(user));
    }

    return (

        <>
            <div onClick={() => selectedUserHandler(user)} className={`${selectedUser?._id === user?._id ? 'bg-zinc-200 text-black' : 'text-white'} flex gap-2 items-center hover:text-zinc-900 hover:bg-zinc-200 rounded p-2 cursor-pointer`}>
                <div className='flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/20 transition'>
                    <div className="relative">
                        <img
                            src={user?.profilePhoto}
                            alt="user-profile"
                            className="w-10 h-10 rounded-full"
                        />
                        <span className={`${isOnline ? 'absolute bottom-0 right-0 block w-3 h-3 bg-green-500 border-2 border-white rounded-full' : ''}`}></span>
                    </div>
                    <p className=" text-sm font-medium">{user?.fullName}</p>
                </div>
            </div>
            <div className='divider my-0 py-0 h-1'></div>
        </>
    )
}

export default OtherUser
