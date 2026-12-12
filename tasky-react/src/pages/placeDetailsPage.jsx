import { useParams, Link } from "react-router";
import { useQuery } from '@tanstack/react-query';
import { getPlace } from "../api/tasky-api";
import Spinner from '../components/Spinner';
import { Container, Typography, Chip, Stack, Button, Alert } from "@mui/material";
import LocationOn from '@mui/icons-material/LocationOn';

const PlaceDetailsPage = () => {
  const { id } = useParams();

  const { data: place, error, isPending, isError } = useQuery({
    queryKey: ['place', { id: id }],
    queryFn: getPlace,
  });

  if (isPending) {
    return <Spinner />;
  }

  return (
    <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
      {isError && <Alert severity="error">{error.message}</Alert>}

      {!isError && (
        <>
          <Typography variant="h4" sx={{ mb: 2 }}>
            {place.name}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mb: 2, justifyContent: 'center' }}>
            <Chip label={place.type} color="primary" />
            <Chip
              label={place.visited ? 'Visited' : 'Not visited'}
              color={place.visited ? 'success' : 'default'}
              sx={place.visited ? { fontWeight: 'bold' } : { bgcolor: '#ffffff', color: '#5d4037', fontWeight: 'bold' }}
            />
            <Chip icon={<LocationOn />} label={place.location} sx={{ bgcolor: '#f5e6d3', color: '#5d4037' }} />
          </Stack>
          {place.notes && <Typography sx={{ fontStyle: 'italic' }}>{place.notes}</Typography>}
        </>
      )}

      <Button variant="contained" sx={{ mt: 3 }} component={Link} to="/places">
        Back to places
      </Button>
    </Container>
  );
};

export default PlaceDetailsPage;
