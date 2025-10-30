const express = require("express");
const router = express.Router();

const { Rental } = require("../models");

//routing func (with shortened links to all functions)
router.post("/new", async (req, res) => {
    try {
        //data insertion func
        const rental = req.body;
        await Rental.create(rental);
        res.status(200).send({
            message: "New transaction added.",
        });
    } catch (error) {
        res.status(500).send({
            message: "Error adding a rental transaction.",
            error,
        });
    }
});

//get all rent orders
router.get("/new", async (req, res) => {
  try {
    const listOfRental = await Rental.findAll();
    res.status(200).json(listOfRental);
  } catch (error) {
    res.status(500).send({
      message: "Renting info retrieval error.",
      error,
    });
  }
});

//get all rents per user
router.get("/all", async (req, res) => {
  try {
    const listOfRental = await Rental.findAll({
        attributes:[],
        include:{},
        where:{}
    });
    res.status(200).json(listOfRental);
  } catch (error) {
    res.status(500).send({
      message: "Rent per user history not found.",
      error,
    });
  }
});

//update values
router.put("/:id", async (req, res) => {
    try {
        //get the id value
        const id = req.params.id;
        const { rent_date, return_date } = req.body;
        //add updates
        const updatedRental = await Rental.update(
            {
                rent_date: rent_date,
                return_date: return_date
            },
            { where: { id: id } }
        );
        res.status(200).send({
            message: "Updates added to the database."
        });
    } catch (error) {
        res.status(500).send({
            message: "Data updating error.",
            error,
        });
    }
});

//delete a rental order; remove comment if needed
/*
router.delete('/:id', async (req,res) => {
    try {
        const id = req.params.id
        //deletion func + details
        const r = await Rental.destroy({
            where: {id: id}
        })
        res.status(200).send({
            message: "Deleted successfully.",
            rental: r
        })
    } catch (error) {
        res.status(500).send({
            message: "Data deletion error.",
            error,
        });
    }
});
*/

module.exports = router;