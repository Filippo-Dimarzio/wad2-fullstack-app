import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';

const types = ["City", "Beach", "Mountain", "Countryside", "Landmark", "Restaurant", "Other"];

const PlaceForm = (props) => {
  return (
    <Box
  component="form"
  sx={{
    '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
  }}
  onSubmit={props.submit}
>
  <div>
    <TextField
      required
      id="outlined-required"
      name="name"
      label="Place Name"
      value={props.form.name}
      slotProps={{ inputLabel: { shrink: true } }}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
      required
      name="location"
      label="Location"
      value={props.form.location}
      slotProps={{ inputLabel: { shrink: true } }}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <TextField
      select
      name="type"
      label="Type"
      value={props.form.type}
      slotProps={{ inputLabel: { shrink: true } }}
      onChange={(event) => props.change(event)}
    >
      {types.map((type) => (
        <MenuItem key={type} value={type}>
          {type}
        </MenuItem>
      ))}
    </TextField>
  </div>

  <div>
    <TextField
      name="notes"
      id="outlined-multiline-static"
      label="Notes"
      value={props.form.notes}
      slotProps={{ inputLabel: { shrink: true } }}
      multiline
      rows={4}
      onChange={(event) => props.change(event)}
    />
  </div>

  <div>
    <Button
      type="submit"
      variant="contained"
      color={props.added ? "success" : "primary"}
      sx={{
        m: 1,
        p: 1,
        width: '95%'
      }}
    >
      {props.added ? "Place added!" : props.form._id ? "Save Changes" : "Add Place"}
    </Button>
  </div>
</Box>

  );
};

export default PlaceForm;
