import React, { useState } from 'react';
import Singlebday from './Singlebday';
import { Bday } from './data.js';

const Birthday = () => {
  const [BdayData, setBdayData] = useState(Bday);

  // Remove all
  const RemoveAll = () => {
    setBdayData([]);
  };

  // Refresh all (restore original data)
  const RefreshAll = () => {
    setBdayData(Bday);
  };

  // Remove single item by id
  const Remove = (id) => {
    const newItems = BdayData.filter((item) => item.id !== id);
    setBdayData(newItems);
  };

  return (
    <div className="w-full sm:w-1/3 lg:w-[40%] xl:w-1/3 shadow-lg rounded-md p-5 mx-auto">
      {/* Heading */}
      <h1 className="text-center text-4xl mb-5">
        {BdayData.length} {BdayData.length === 1 ? 'Birthday' : 'Birthdays'} today
      </h1>

      {/* List */}
      {BdayData.map((item) => (
        <Singlebday
          key={item.id}
          {...item}
          onRemove={() => Remove(item.id)}   // pass the delete handler
        />
      ))}

      {/* Button */}
      <button
        onClick={BdayData.length === 0 ? RefreshAll : RemoveAll}
        className={`w-1/2 block mx-auto p-2 text-white font-semibold cursor-pointer rounded-md transition-all duration-300
          ${BdayData.length === 0
            ? 'bg-yellow-400 hover:bg-yellow-600'
            : 'bg-red-500 hover:bg-red-700'
          }`}
      >
        {BdayData.length === 0 ? 'Refresh All' : 'Remove All'}
      </button>
    </div>
  );
};

export default Birthday;