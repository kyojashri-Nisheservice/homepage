import React from 'react';
import Filter from './components/Filter/Filter';
import Review from './components/Review/Review';
//import Cart from './components/Cart/Cart';
import "./index.css";
const App = () => {
  const appStyle = {
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
  };

  return (
    <div style={appStyle}>
    
      <Filter /> 
      <Review />
    </div>
  );
};

export default App;
