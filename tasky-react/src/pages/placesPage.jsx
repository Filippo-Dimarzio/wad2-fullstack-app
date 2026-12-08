import Place from '../assets/components/Place';
import PlaceForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getPlaces, addPlace, deletePlace, updatePlace } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function PlacesPage() {

  const [placeState, setPlaceState] = useState({ places: [] });

  useEffect(() => {
    getPlaces().then(places => {
      setPlaceState({ places: places });
    });
  }, []);

  const [formState, setFormState] = useState({
    name: "",
    location: "",
    type: "City",
    notes: ""
  });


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

  const editHandler = (placeIndex) => {
    const place = placeState.places[placeIndex];
    setFormState({
      _id: place._id,
      name: place.name,
      location: place.location,
      type: place.type,
      notes: place.notes ?? ""
    });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "name":
        form.name = event.target.value;
        break;
      case "location":
        form.location = event.target.value;
        break;
      case "type":
        form.type = event.target.value;
        break;
      case "notes":
        form.notes = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const form = { ...formState };
    if (form._id) {
      await updatePlace(form);
    } else {
      await addPlace(form);
    }
    const places = await getPlaces();
    setPlaceState({ places: places });
    setFormState({
      name: "",
      location: "",
      type: "City",
      notes: ""
    });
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
              id={place._id}
              name={place.name}
              location={place.location}
              type={place.type}
              notes={place.notes}
              visited={place.visited}
              key={place._id}
              markVisited={() => visitedHandler(index)}
              editPlace={() => editHandler(index)}
              deletePlace={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>

      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <PlaceForm
            form={formState}
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>

    </>
  );
}

export default PlacesPage;
