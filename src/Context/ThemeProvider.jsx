import React from 'react';
import TheContext from './TheContext';
import UseLocalStorage from '../hooks/UseLocalStorage';




const ThemeProvider = ({children}) => {
    // const [dark, setDark] = useState(false)
    const [storedValue, setStoredValue] = UseLocalStorage('theme', '')
    // const name="fouzia"
    // const themeData = {
    //     dark,
    //     setDark,
    //     name 
    // }
    return (
      <TheContext value={{storedValue , setStoredValue}}>
        {children}
      </TheContext>
    );
};

export default ThemeProvider;