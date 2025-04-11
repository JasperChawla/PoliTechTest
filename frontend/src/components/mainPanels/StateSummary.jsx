// Example: Accessing stateData in a child component
import React, { useContext } from 'react';
import { StateDataContext } from '../../context/StateDataContext';

function StateSummary() {
  return (<div>State Summary</div>);
}

export default StateSummary;