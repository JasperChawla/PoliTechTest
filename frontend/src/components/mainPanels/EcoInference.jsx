import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import Grid from '@mui/material/Grid2'

import DataSwapButtons from '../ecologicalInference/dataSwapButtons';
import ChoroplethMap from '../ecologicalInference/choroplethMap';
import DensityPlot from '../ecologicalInference/densityPlot';

function EcoInference(){

    const [EIData, setEIData] = useState('');  // EI data has the PPM(Post Posterior Mean, AKA estimated average) of each group and candidate
    const [candidates, setCandidates] = useState('');
    const [demographics, setDemographics] = useState('');
    const [precincts, setPrecincts] = useState('');
    const [candidate, setCandidate] = useState('');
    const [demographic, setDemographic] = useState('');
    const [precinct, setPrecinct] = useState(null); 
    const [specificPrecinctData, setSpecificPrecinctData] = useState('') 
    // const [abstain, setAbstain] = useState('');
  
    useEffect(() => {
        // Load EI Data
        fetch('data/ei_data.csv')
          .then((response) => response.text())
          .then((fileContent) => {
            const fileData = Papa.parse(fileContent, {
              header: true,
              skipEmptyLines: true,
              dynamicTyping: true,
            }).data;
    
            console.log('Loaded EI Data:', fileData);
            setEIData(fileData);
          });
    
        // Load Helper File
        fetch('data/helper.csv')
          .then((response) => response.text())
          .then((fileContent) => {
            const fileData = Papa.parse(fileContent, {
              header: true,
              skipEmptyLines: true,
              dynamicTyping: true,
            }).data;
    
            console.log('Loaded Helper File:', fileData);
    
            const demographics = fileData.map((row) => row.Demographics).filter(Boolean);
            const candidates = fileData.map((row) => row.Candidates).filter(Boolean);
            const precincts = fileData.map((row) => row.Precincts).filter(Boolean);
    
            setDemographics(demographics);
            setCandidates(candidates);
            setPrecincts(precincts);
    
            setDemographic(demographics[0]);
            setCandidate(candidates[0]);
          });
    
        // Load Specific Precinct Data
        fetch('data/test_spd.csv')
          .then((response) => response.text())
          .then((fileContent) => {
            const fileData = Papa.parse(fileContent, {
              header: true,
              skipEmptyLines: true,
              dynamicTyping: true,
            }).data;
    
            console.log('Loaded Specific Precinct Data:', fileData);
            setSpecificPrecinctData(fileData);
          });
      }, []);

    // if not all data is uploaded yet
    if (EIData === '' || candidates === '' || demographics === '' || specificPrecinctData === '') { 
      return (
        <div>
          <label htmlFor="EIData">EI Data </label>
          <input type="file" onChange={(event) => handleDataFileChange(0, event)} style={{ marginLeft: '74px' }} id={"EIData"} />
          <br></br>
          {/* <label htmlFor="map">Map File </label>
          <input type="file" onChange={(event) => handleMapFileChange(0, event)} style={{ marginLeft: '52px' }} id={"map"} />
          <br></br> */}
          <label htmlFor="data">Helper File </label>
          <input type="file" onChange={(event) => handleHelperFileChange(0, event)} style={{ marginLeft: '48px' }} id={"helper"} />
          <br></br>
          <label htmlFor="data">Specific Precinct Data File </label>
          <input type="file" onChange={(event) => handleSPDFileChange(0, event)} style={{ marginLeft: '12px' }} id={"spd"} />
          <br></br>
        </div>
      );
    }
    // once all data is uploaded
    else {
  
      return (
        <Grid container spacing={2} sx={{ flexGrow: 1, textAlign: 'center' }}>
  
          <Grid item="true" size={12}>
            <DataSwapButtons
              demographics={demographics}
              candidates={candidates}
              setDemographic={setDemographic}
              setCandidate={setCandidate}
            />
          </Grid>
  
  
          <Grid item="true" size={{ xs: 12, md: 6, lg: 6 }}  >
            <DensityPlot
              data={EIData}
              precinct={precinct}
              precincts={precincts}
              demographic={demographic}
              candidate={candidate}
              specificPrecinctData={specificPrecinctData}
            />
          </Grid>
  
          {/* <Grid item="true" size={{ xs: 12, md: 6, lg: 6 }}  >
            <ChoroplethMap
              data={georgiaMapData}
              demographic={demographic}
              candidate={candidate}
              setPrecinct={setPrecinct}
            />
          </Grid> 
   */}
  
        </Grid>
      );
  
  
    }
  
}

export default EcoInference
