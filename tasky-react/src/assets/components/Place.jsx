import { Box, Button, Card, CardActions, CardContent, CardHeader, Chip, Grid, Stack } from '@mui/material';
import { Link } from 'react-router';
import CheckCircle from '@mui/icons-material/CheckCircle';
import Delete from '@mui/icons-material/Delete';
import Edit from '@mui/icons-material/Edit';
import LocationOn from '@mui/icons-material/LocationOn';
import Visibility from '@mui/icons-material/Visibility';

const Place = (props) => {
  return (
    <Grid size={{ xs: 12, md: 6 }}>
      <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3, bgcolor: props.visited ? '#e8f5e9' : '#fff' }}>
        <CardHeader title={props.name} sx={{ bgcolor: '#e3f2fd', textAlign: 'center' }} />
        <CardContent>
          <Stack direction="row" spacing={1} sx={{ mb: 2, justifyContent: 'space-between' }}>
            <Chip label={props.type} color="primary" size="small" />
            <Chip label={props.visited ? 'Visited' : 'Not visited'} color={props.visited ? 'success' : 'default'} size="small" />
          </Stack>
          <Chip icon={<LocationOn />} label={props.location} variant="outlined" size="small" sx={{ mb: 2 }} />
          {props.notes && <Box sx={{ textAlign: 'center', fontStyle: 'italic' }}>{props.notes}</Box>}
        </CardContent>
        <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
          <Button variant="contained" color="success" size="small" startIcon={<CheckCircle />} onClick={props.markVisited}>Visited</Button>
          <Link to={`/places/${props.id}`}>
            <Button variant="contained" color="info" size="small" startIcon={<Visibility />}>View</Button>
          </Link>
          <Button variant="contained" color="primary" size="small" startIcon={<Edit />} onClick={props.editPlace}>Edit</Button>
          <Button variant="contained" color="error" size="small" startIcon={<Delete />} onClick={props.deletePlace}>Delete</Button>
        </CardActions>
      </Card>
    </Grid>
  );
};

export default Place;
