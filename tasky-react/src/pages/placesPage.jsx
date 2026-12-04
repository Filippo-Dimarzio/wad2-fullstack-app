import Place from '../assets/components/Place';
import { useState, useEffect } from 'react';
import { getPlaces, deletePlace, updatePlace } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function PlacesPage() {

  const [placeState, setPlaceState] = useState({ places: [] });

  useEffect(() => {
    getPlaces().then(places => {
      setPlaceState({ places: places });
    });
  }, []);


  const visitedHandler = (placeIndex) => {
    const places = [...placeState.places];
    places[placeIndex].visited = !places[placeIndex].visited;
    updatePlace(places[placeIndex]);
    setPlaceState({ places });
  }

  const deleteHandler = (placeIndex) => {
    const places = [...placeState.places];
    const id = places[placeIndex]._id;
    places.splice(placeIndex, 1);
    deletePlace(id);
    setPlaceState({ places });
  }

  return (
    <>
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {placeState.places.map((place, index) => (
            <Place
              name={place.name}
              location={place.location}
              type={place.type}
              notes={place.notes}
              visited={place.visited}
              key={place._id}
              markVisited={() => visitedHandler(index)}
              deletePlace={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>
    </>
  );
}

export default PlacesPage;
