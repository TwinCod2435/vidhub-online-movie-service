const express = require("express");
const router = express.Router();

const { RentInfo } = require("../models"); //import model

//routing func (with shortened links to all functions)
router.post("/new", async (req, res) => {
    try {
        //data insertion func
        const rentinfo = req.body;
        await RentInfo.create(rentinfo);
        res.status(200).send({
            message: "New renta; details added.",
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occured during data insertion.",
            error,
        });
    }
});

//retrieve order details
router.get("/all", async (req, res) => {
    try {
        const listOfRentInfo = await RentInfo.findAll();
        res.status(200).json(listOfRentInfo);
    } catch (error) {
        res.status(500).send({
            message: "Rental details cannot be retrieved.",
            error,
        });
    }
});

//update transaction
router.put("/:id", async (req, res) => {
    try {
        //get the id value
        const id = req.params.id;
        const { rent_price, rent_count } = req.body;
        //add updates
        const updatedCustomer = await Customer.update(
            {
                rent_price: rent_price,
                rent_count: rent_count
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

//delete a purchase order detail
router.delete('/:id', async (req,res) => {
    try {
        const id = req.params.id
        //deletion func + details
        const r_info = await RentInfo.destroy({
            where: {id: id}
        })
        res.status(200).send({
            message: "Deleted successfully.",
            RentInfo: r_info
        })
    } catch (error) {
        res.status(500).send({
            message: "Data deletion error.",
            error,
        });
    }
});


module.exports = router;