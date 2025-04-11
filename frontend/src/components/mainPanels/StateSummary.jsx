// Example: Accessing stateData in a child component
import React, { useContext } from 'react';
import { StateDataContext } from '../../context/StateDataContext';

function StateSummary() {
    const { stateData } = useContext(StateDataContext);

    return (
      <div>
        <h1>State Data:</h1>
        <pre>{stateData ? JSON.stringify(stateData.stateData?.demographicData, null, 2) : 'Loading State Data...'}</pre>
      </div>
    );
}

export default StateSummary;