const express = require("express");
const router = express.Router();

const { Purchase } = require("../models");

//routing func (with shortened links to all functions)
router.post("/new", async (req, res) => {
    try {
        //data insertion func
        const purchase = req.body;
        await Purchase.create(purchase);
        res.status(200).send({
            message: "New transaction added.",
        });
    } catch (error) {
        res.status(500).send({
            message: "Error adding a purchase transaction.",
            error,
        });
    }
});

//get all purchase orders
router.get("/all", async (req, res) => {
  try {
    const listOfPurchase = await Purchase.findAll();
    res.status(200).json(listOfPurchase);
  } catch (error) {
    res.status(500).send({
      message: "Order data retrieval error.",
      error,
    });
  }
});

//get all purchases per user
router.get("/all/:id", async (req, res) => {
  try {
    const listOfPurchase = await Purchase.findAll({
        attributes:["id", "pDate", "CustomerId"],
        include:{},
        where:{}
    });
    res.status(200).json(listOfPurchase);
  } catch (error) {
    res.status(500).send({
      message: "User transaction data retrieval error.",
      error,
    });
  }
});

//update values
router.put("/:id", async (req, res) => {
    try {
        //get the id value
        const id = req.params.id;
        const { pDate } = req.body;
        //add updates
        const updatedPurchase = await Purchase.update(
            {
                pDate: pDate,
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

//delete a purchase order
/*router.delete('/:id', async (req,res) => {
    try {
        const id = req.params.id
        //deletion func + details
        const p = await Purchase.destroy({
            where: {id: id}
        })
        res.status(200).send({
            message: "Deleted successfully.",
            purchase: p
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