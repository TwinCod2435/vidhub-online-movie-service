const express = require("express");
const router = express.Router();

const { Movie } = require("../models");

//routing func
router.post("/new", async (req, res) => {
  try {
    //data insertion func
    const movie = req.body;
    await Movie.create(movie);
    res.status(200).send({
      message: "New movie added.",
    });
  } catch (error) {
    res.status(500).send({
      message: "Error adding a movie into the catalog.",
      error,
    });
  }
});

//get all movies
router.get("/", async (req, res) => {
  try {
    const listOfMovie = await Movie.findAll();
    res.status(200).json(listOfMovie);
  } catch (error) {
    res.status(500).send({
      message: "Movie info retrieval error.",
      error,
    });
  }
});

//update catalog
router.put("/:id", async (req, res) => {
  try {
    //get the id value
    const id = req.params.id;
    const { mov_year, mov_price, mov_rentalPrice, mov_title } = req.body;
    //add updates
    const updatedMovie = await Movie.update(
      {
        mov_year: mov_year,
        mov_price: mov_price,
        mov_rentalPrice: mov_rentalPrice,
        mov_title: mov_title,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Updates added to the database.",
    });
  } catch (error) {
    res.status(500).send({
      message: "Data updating error.",
      error,
    });
  }
});

//delete a film\
/*
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    //deletion func + details
    const mov = await Movie.destroy({
      where: { id: id },
    });
    res.status(200).send({
      message: "Deleted successfully.",
      movie: mov,
    });
  } catch (error) {
    res.status(500).send({
      message: "Data deletion error.",
      error,
    });
  }
});
*/

module.exports = router;
