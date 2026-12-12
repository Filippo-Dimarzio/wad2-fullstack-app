import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import Box from '@mui/material/Box';
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import PlacesPage from "./pages/placesPage";
import PlaceDetailsPage from "./pages/placeDetailsPage";
import StartPage from "./pages/startPage";
import ProfilePage from "./pages/profilePage";
import AuthContextProvider from "./contexts/authContext";
import ProtectedRoutes from "./protectedRoutes";
import Header from "./components/SiteHeader";
import './App.css';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthContextProvider>
          <Header />

          <Box sx={{ bgcolor: '#dcedc8', borderRadius: 3, maxWidth: 1100, width: '90%', mx: 'auto', my: 4, p: 4 }}>
            <Routes>
              <Route path="/" element={< StartPage />} />
              <Route path="/login" element={< LoginPage />} />
              <Route path="/signup" element={< SignupPage />} />
              <Route path="/profile" element={< ProfilePage />} />
              <Route element={<ProtectedRoutes />}>
                <Route path="/places" element={< PlacesPage />} />
                <Route path="/places/:id" element={< PlaceDetailsPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Box>
        </AuthContextProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
