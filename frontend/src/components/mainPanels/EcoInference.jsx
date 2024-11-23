import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import Grid from '@mui/material/Grid2'

import DataSwapButtons from '../ecologicalInference/dataSwapButtons';
import ChoroplethMap from '../ecologicalInference/choroplethMap';
import DensityPlot from '../ecologicalInference/densityPlot';

function EcoInference({ onMapData2, onDemoData2, onCandiData2}){
    const [mapData, setMapData] = useState(null);
    const [EIData, setEIData] = useState('');  
    const [candidates, setCandidates] = useState('');
    const [demographics, setDemographics] = useState('');
    const [precincts, setPrecincts] = useState('');
    const [candidate, setCandidate] = useState('Perdue');
    const [demographic, setDemographic] = useState('Hispanic');
    const [precinct, setPrecinct] = useState(null); 
    const [specificPrecinctData, setSpecificPrecinctData] = useState('') 
    // const [abstain, setAbstain] = useState('');
  
    useEffect(() => {

            fetch('data/Ossoff_Perdue.geojson')
            .then(response => response.json())
            .then((geojson) => {
                setMapData(geojson);
                console.log(geojson);
            })
            .catch(error => {
                console.error('Error loading GeoJSON file:', error);
            });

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

      // Pass data to App
      useEffect(() => {
        if (mapData && demographics && candidates) {
            onMapData2?.(mapData);
            onDemoData2?.(demographic);
            onCandiData2?.(candidate);
        }
    }, [mapData, demographic, candidate, onMapData2, onDemoData2, onCandiData2]);
    

    // if not all data is uploaded yet
    if (EIData === '' || candidates === '' || demographics === '' || specificPrecinctData === '' || mapData === null) { 
      return (
        <div>
            Loading Data, Please wait..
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
  
  
        </Grid>
      );
  
  
    }
  
}

export default EcoInference
