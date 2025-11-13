import { Navigate, Route, Routes } from "react-router";
import Home from "./Home";
import About from "./About";
import Login from "./login";
import Navbar from "./Navbar";
import PageNotFound from "./PageNotfound";
import Collage from "./Collage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/collage" element={<Collage />}></Route>

        <Route path="/*" element={<PageNotFound />} />
        {/* <Route path="*" element={<Navigate to="/login" />} /> */}
      </Routes>
    </>
  );
}

export default App;
