import React, { createContext, useState } from 'react';

export const StateDataContext = createContext();

export const StateDataProvider = ({ children }) => {
  const [stateData, setStateData] = useState(null);

  return (
    <StateDataContext.Provider value={{ stateData, setStateData }}>
      {children}
    </StateDataContext.Provider>
  );
};
