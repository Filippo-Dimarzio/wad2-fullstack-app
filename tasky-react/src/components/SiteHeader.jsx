import { useContext } from "react";
import { useNavigate, Link } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";

const navButton = {
  bgcolor: "#ffffff",
  color: "#5d4037",
  fontWeight: "bold",
  borderRadius: 2,
  px: 2,
  boxShadow: "0 3px 0 #5d4037",
  "&:hover": { bgcolor: "#efebe9" },
};

const Header = () => {
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: "#8d6e63", color: "#ffffff" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{ color: "inherit", textDecoration: "none", fontWeight: "bold" }}
          >
            Travel Places
          </Typography>

          <Box component="nav" sx={{ display: "flex", gap: 2 }}>
            {context.isAuthenticated ? (
              <>
                <Button component={Link} to="/places" sx={{ ...navButton }}>
                  Places
                </Button>
                <Button component={Link} to="/profile" sx={{ ...navButton }}>
                  Profile
                </Button>
              </>
            ) : (
              <>
                <Button component={Link} to="/login" sx={{ ...navButton }}>
                  Login
                </Button>
                <Button component={Link} to="/signup" sx={{ ...navButton }}>
                  Signup
                </Button>
              </>
            )}
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {context.isAuthenticated ? (
            <>
              <Typography sx={{ fontWeight: "bold" }}>Welcome {context.userName}!</Typography>
              <Button sx={{ ...navButton }} onClick={() => context.signout()}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Typography sx={{ fontWeight: "bold" }}>You are not logged in</Typography>
              <Button sx={{ ...navButton }} onClick={() => navigate("/login")}>
                Login
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
