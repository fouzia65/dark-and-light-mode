import React, { useContext, useEffect } from 'react';
import { NavLink } from 'react-router';
import TheContext from '../Context/TheContext';

const Navbar = () => {
    const {storedValue, setStoredValue} = useContext(TheContext)
    
    useEffect(()=>{

        if(storedValue === 'dark'){
             document.documentElement.setAttribute('data-theme', storedValue);
        }
        else{
             document.documentElement.setAttribute('data-theme', storedValue);
        }
    },[storedValue])
    return (
        <div>
            <div className='flex  gap-3'>
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/signUp'}>signUP</NavLink>
                {
                    storedValue === 'dark' ? <button onClick={() => setStoredValue(' ')}>Light</button> 
                    : <button onClick={() => setStoredValue('dark')} >dark</button>
                }
                
            </div>
        </div>
    );
};

export default Navbar;