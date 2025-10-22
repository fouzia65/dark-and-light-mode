import React from 'react';

const SignUp = () => {
    return (
        <div className='flex flex-col gap-3'>
            <input type="text" name="name" className='border-2' placeholder='enter name' />
            <input type="email" name="email" className='border-2' placeholder='enter email' />
        </div>
    );
};

export default SignUp;