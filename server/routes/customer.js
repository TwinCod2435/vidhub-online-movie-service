const express = require("express");
const router = express.Router();

const { Customer } = require("../models"); //import model

//routing func
router.post("/new", async (req, res) => {
  try {
    //data insertion func
    const customer = req.body;
    // console.log(customer); //post_debug
    await Customer.create(customer);
    res.status(200).send({
      message: "New customer added.",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during data insertion.",
      error,
    });
  }
});

//get all customers
router.get("/all", async (req, res) => {
  try {
    const listOfCustomer = await Customer.findAll();
    console.log(listOfCustomer); //get_debug
    res.status(200).json(listOfCustomer);
  } catch (error) {
    res.status(500).send({
      message: "Customer info retrieval error.",
      error: error,
    });
  }
});

//update values
router.put("/:id", async (req, res) => {
  try {
    //get the id value
    const id = req.params.id;
    const { firstName, lastName, email } = req.body;
    //add updates
    const updatedCustomer = await Customer.update(
      {
        firstName: firstName,
        lastName: lastName,
        email: email,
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

//delete a customer
/*
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    //deletion func + details
    const cust = await Customer.destroy({
      where: { id: id },
    });
    res.status(200).send({
      message: "Deleted successfully.",
      customer: cust,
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
