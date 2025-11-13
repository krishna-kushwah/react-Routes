import { Link } from "react-router";
function PageNotFound() {
  return (
    <div style={{ textAlign: "center" }}>
      <div>
        <Link to={"/"}> Go to Home Page</Link>
      </div>
      <h1>Page Not Found</h1>
      <h2>404 ERROR</h2>
    </div>
  );
}
export default PageNotFound;
