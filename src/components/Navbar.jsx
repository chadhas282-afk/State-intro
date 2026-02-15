import React, {useEffect} from 'react';

const Navbar = ({color}) => {
  useEffect(() => {
    alert("color was changed")
  
    
  }, [color])
   useEffect(() => {
    alert("welcome to my page")
  
    return () => {
      alert("component unmounter")
    }
  }, [])
  
  return (
    <div>
      I am a navbar of {color}
    </div>
  );
}

export default Navbar;
