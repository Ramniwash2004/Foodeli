import styled, { ThemeProvider } from "styled-components";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lightTheme } from "./utils/Themes";
import Home from "./pages/Home.jsx";
import { useState } from "react";
import Authentication from "./pages/Authentication.jsx";
import Navbar from "./components/Navbar.jsx";
import Favourites from "./pages/Favourites.jsx";
import Cart from "./pages/Cart.jsx";
import FoodDetails from "./pages/FoodDetails.jsx";
import FoodListing from "./pages/FoodListing.jsx";
import { useSelector } from "react-redux";

const Container = styled.div``;

function App() {
  const { currentUser } = useSelector((state) => state.user);
  // const { open, message, severity } = useSelector((state) => state.snackbar);
  const [openAuth, setOpenAuth] = useState(false);
  return (
    <ThemeProvider theme={lightTheme}>
      <BrowserRouter>
        <Container>

          {/* navbar me siginup and signin  button ko click krne pr navbar.jsx setOpenAuth true kr de ga */}
          <Navbar
            setOpenAuth={setOpenAuth}
            openAuth={openAuth}
            currentUser={currentUser}
          />
          <Routes>
            <Route path="/" exact element={<Home />} />
            <Route path="/favorite" exact element={<Favourites />} />
            <Route path="/cart" exact element={<Cart />} />
            <Route path="/dishes/:id" exact element={<FoodDetails />} />
            <Route path="/dishes" exact element={<FoodListing />} />
          </Routes>

          {/* jb authentication wala page htana hoga to setOpenAuth false kr dena */}
          {openAuth && (
            <Authentication setOpenAuth={setOpenAuth} openAuth={openAuth} />
          )}
        </Container>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;