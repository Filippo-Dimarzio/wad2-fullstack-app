import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getPlace } from "../api/tasky-api";
import { Container, Typography, Chip, Stack, Button, Alert } from "@mui/material";
import LocationOn from '@mui/icons-material/LocationOn';

const PlaceDetailsPage = () => {
  const { id } = useParams();
  const [place, setPlace] = useState(null);

  useEffect(() => {
    getPlace(id).then(place => {
      setPlace(place);
    });
  }, [id]);

  return (
    <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
      {!place && <h2>Waiting for API data</h2>}

      {place && place.msg && <Alert severity="error">{place.msg}</Alert>}

      {place && place.name && (
        <>
          <Typography variant="h4" sx={{ mb: 2 }}>
            {place.name}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mb: 2, justifyContent: 'center' }}>
            <Chip label={place.type} color="primary" />
            <Chip label={place.visited ? 'Visited' : 'Not visited'} color={place.visited ? 'success' : 'default'} />
            <Chip icon={<LocationOn />} label={place.location} variant="outlined" />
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
