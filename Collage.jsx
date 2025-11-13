import { NavLink, Outlet } from "react-router";

function Collage() {
  return (
    <div className="collage" style={{ textAlign: "center" }}>
      <h1>Collage page</h1>
      <NavLink className="link" to="student">
        Studend
      </NavLink>
      <NavLink className="link" to="/department">
        Department
      </NavLink>
      <NavLink className="link" to="/details">
        Collage Details
      </NavLink>
      <Outlet />
    </div>
  );
}

export default Collage;
