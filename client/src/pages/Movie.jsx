import React, { useEffect, useState } from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import MovieSelection from "../components/MovieSelection";
import axios from "axios";

const Movie = () => {
  const [movieData, setMovieData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3005/api/movies").then((response) => {
      console.log(response);
      setMovieData(response.data)
    });
  }, []);
  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Movies</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-3 center">
        <h3>Top Films</h3>
      </div>

      <MovieSelection movieData={movieData}/>
    </div>
  );
};
export default Movie;
