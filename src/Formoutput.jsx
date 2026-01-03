import React, { useContext } from 'react';
import MyContext from './Myconetext';

const Formoutput = () => {
  const { data, handleDelete } = useContext(MyContext);

  return (
    <>
      {data.map((value, index) => (
        <div
          key={index}
          className="bg-gray-200 text-black text-xl p-3 rounded-lg mb-4"
        >
          <div className="flex justify-between px-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg text-white items-center py-2">

            <span className="font-bold">
              {index + 1}.
            </span>

            <span>{value.name}</span>
            <span>{value.reg}</span>
            <span>{value.cgpa}</span>

            <button
              onClick={() => handleDelete(index)}
       
              className="border-2 border-black px-2 py-1 rounded-lg bg-pink-500 hover:bg-blue-600"
            >
              Delete
            </button>

          </div>
        </div>
      ))}
    </>
  );
};

export default Formoutput;


