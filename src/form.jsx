import React, { useState } from 'react';
import Forminput from './Forminput';
import Formoutput from './Formoutput';
import MyContext from './Myconetext';

const Form = () => {
  const [data, setData] = useState([]);

  // Add new record
  const handleAdd = (newData) => {
    setData(prevData => [...prevData, newData]);
           console.log('data added');
           console.log(newData);
  };

  // Delete record+
  const handleDelete = (index) => {
    const updatedData = data.filter((_, i) => i !== index);
    setData(updatedData);
    console.log('data deleted');
  };

  return (
    <MyContext.Provider value={{ data, handleAdd, handleDelete }}>
      <div>
        <Forminput />
        <Formoutput />
      </div>
    </MyContext.Provider>
  );
};

export default Form;