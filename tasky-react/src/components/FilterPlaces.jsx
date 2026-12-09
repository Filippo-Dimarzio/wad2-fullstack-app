import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';

const types = ["All", "City", "Beach", "Mountain", "Countryside", "Landmark", "Restaurant", "Other"];
const visitedOptions = ["All", "Visited", "Not visited"];

const FilterPlaces = (props) => {

  const handleTypeChange = (e) => {
    props.onUserInput("type", e.target.value);
  };

  const handleVisitedChange = (e) => {
    props.onUserInput("visited", e.target.value);
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4 }}>
      <TextField
        select
        variant="outlined"
        label="Filter by type"
        value={props.typeFilter}
        onChange={handleTypeChange}
        sx={{ width: '20ch' }}
      >
        {types.map((type) => (
          <MenuItem key={type} value={type}>
            {type}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        variant="outlined"
        label="Filter by visited"
        value={props.visitedFilter}
        onChange={handleVisitedChange}
        sx={{ width: '20ch' }}
      >
        {visitedOptions.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
};

export default FilterPlaces;
