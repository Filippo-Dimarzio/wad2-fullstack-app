import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';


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

  <Box sx={{ m: 1 }}>
    <label>
      Type:
      <select name="type" value={props.form.type} onChange={(event) => props.change(event)}>
        <option value="City">City</option>
        <option value="Beach">Beach</option>
        <option value="Mountain">Mountain</option>
        <option value="Countryside">Countryside</option>
        <option value="Landmark">Landmark</option>
        <option value="Restaurant">Restaurant</option>
        <option value="Other">Other</option>
      </select>
    </label>
  </Box>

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
      color="primary"
      sx={{
        m: 1,
        p: 1,
        width: '95%'
      }}
    >
      {props.form._id ? "Save Changes" : "Add Place"}
    </Button>
  </div>
</Box>

  );
};

export default PlaceForm;
