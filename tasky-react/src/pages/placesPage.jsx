import Place from '../assets/components/Place';
import PlaceForm from '../components/Form';
import FilterPlaces from '../components/FilterPlaces';
import Spinner from '../components/Spinner';
import { useState, useEffect } from 'react';
import { getPlaces, addPlace, deletePlace, updatePlace } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';

function PlacesPage() {

  const [placeState, setPlaceState] = useState({ places: [] });
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [visitedFilter, setVisitedFilter] = useState("All");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    getPlaces().then(places => {
      setPlaceState({ places: places });
      setLoading(false);
    }).catch(() => {
      setErrorMessage("Unable to load your places. Please try again.");
      setLoading(false);
    });
  }, []);

  const [formState, setFormState] = useState({
    name: "",
    location: "",
    type: "City",
    notes: ""
  });


  const visitedHandler = (place) => {
    place.visited = !place.visited;
    updatePlace(place);
    setPlaceState({ places: [...placeState.places] });
  }

  const deleteHandler = (place) => {
    const places = placeState.places.filter((p) => p._id !== place._id);
    deletePlace(place._id);
    setPlaceState({ places });
  }

  const editHandler = (place) => {
    setFormState({
      _id: place._id,
      name: place.name,
      location: place.location,
      type: place.type,
      notes: place.notes ?? ""
    });
  }

  const filterChangeHandler = (type, value) => {
    if (type === "type") setTypeFilter(value);
    else setVisitedFilter(value);
  };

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
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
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

  if (loading) {
    return <Spinner />;
  }

  if (errorMessage) {
    return <Alert severity="error">{errorMessage}</Alert>;
  }

  const displayedPlaces = placeState.places
    .filter((p) => {
      return typeFilter !== "All" ? p.type === typeFilter : true;
    })
    .filter((p) => {
      if (visitedFilter === "Visited") return p.visited;
      if (visitedFilter === "Not visited") return !p.visited;
      return true;
    });

  return (
    <>
      <Container maxWidth="md" component="main">
        <FilterPlaces
          onUserInput={filterChangeHandler}
          typeFilter={typeFilter}
          visitedFilter={visitedFilter}
        />

        {displayedPlaces.length === 0 && (
          <Typography sx={{ textAlign: 'center' }}>No places to show.</Typography>
        )}

        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {displayedPlaces.map((place) => (
            <Place
              id={place._id}
              name={place.name}
              location={place.location}
              type={place.type}
              notes={place.notes}
              visited={place.visited}
              key={place._id}
              markVisited={() => visitedHandler(place)}
              editPlace={() => editHandler(place)}
              deletePlace={() => deleteHandler(place)}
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
            added={added}
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>

    </>
  );
}

export default PlacesPage;
