import React from 'react';
import { RiDeleteBin5Fill } from 'react-icons/ri';

function Singlebday({ id, name, age, image, onRemove }) {
  return (
    <div className="flex p-4 shadow my-4 justify-between items-center">
      <div className="flex gap-3 items-center">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <h5 className="text-xl">{name}</h5>
          <p className="text-gray-500">{age} years old</p>
        </div>
      </div>

      <div
        className="w-[50px] h-[50px] rounded-full text-white cursor-pointer hover:bg-red-700 bg-red-500 flex justify-center items-center"
        onClick={onRemove}   // trigger removal when clicked
      >
        <RiDeleteBin5Fill />
      </div>
    </div>
  );
}

export default Singlebday;