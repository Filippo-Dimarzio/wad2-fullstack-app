import { Box, Button, Card, CardActions, CardContent, CardHeader, Chip, Grid, Stack } from '@mui/material';
import { Link } from 'react-router';
import CheckCircle from '@mui/icons-material/CheckCircle';
import Delete from '@mui/icons-material/Delete';
import Edit from '@mui/icons-material/Edit';
import LocationOn from '@mui/icons-material/LocationOn';
import Visibility from '@mui/icons-material/Visibility';

const beige = {
  bgcolor: '#f5e6d3',
  color: '#5d4037',
  '&:hover': { bgcolor: '#ead6bf' },
};

const Place = (props) => {
  return (
    <Grid size={{ xs: 12, md: 6 }}>
      <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3, bgcolor: '#8d6e63', color: '#ffffff' }}>
        <CardHeader title={props.name} sx={{ bgcolor: '#6d4c41', textAlign: 'center' }} />
        <CardContent>
          <Stack direction="row" spacing={1} sx={{ mb: 2, justifyContent: 'space-between' }}>
            <Chip label={props.type} size="small" sx={{ ...beige }} />
            <Chip
              label={props.visited ? 'Visited' : 'Not visited'}
              color={props.visited ? 'success' : 'default'}
              size="small"
              sx={props.visited ? { fontWeight: 'bold' } : { bgcolor: '#ffffff', color: '#5d4037', fontWeight: 'bold' }}
            />
          </Stack>
          <Chip icon={<LocationOn />} label={props.location} size="small" sx={{ ...beige, mb: 2 }} />
          {props.notes && <Box sx={{ textAlign: 'center', fontStyle: 'italic' }}>{props.notes}</Box>}
        </CardContent>
        <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
          <Button variant="contained" color="success" size="small" startIcon={<CheckCircle />} onClick={props.markVisited}>Visited</Button>
          <Link to={`/places/${props.id}`}>
            <Button variant="contained" color="inherit" size="small" startIcon={<Visibility />} sx={{ ...beige }}>View</Button>
          </Link>
          <Button variant="contained" color="inherit" size="small" startIcon={<Edit />} onClick={props.editPlace} sx={{ ...beige }}>Edit</Button>
          <Button variant="contained" color="error" size="small" startIcon={<Delete />} onClick={props.deletePlace}>Delete</Button>
        </CardActions>
      </Card>
    </Grid>
  );
};

export default Place;
