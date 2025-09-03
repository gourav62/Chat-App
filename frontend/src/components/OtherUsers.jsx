import React from 'react'
import OtherUser from './OtherUser'
import useGetOtehrUser from '../hooks/useGetOtehrUser'
import { useSelector } from 'react-redux';

const OtherUsers = () => {

    //my custom hook
    useGetOtehrUser();
    const { otherUsers } = useSelector(store => store.user);
    if (!otherUsers) return; //early return in react

    return (
        <div className='overflow-auto flex-1'>
            {
                otherUsers?.map((user) => {
                    return (
                        <OtherUser key={user._id} user={user} />
                    )
                })
            }

        </div>
    )
}

export default OtherUsers