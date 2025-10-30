const express = require("express");
const router = express.Router();

const { PurchaseInfo, Purchase } = require("../models"); //import model

//routing func (with shortened links to all functions)
router.post("/new", async (req, res) => {
    try {
        //data insertion func
        const purchaseinfo = req.body;
        await PurchaseInfo.create(purchaseinfo);
        res.status(200).send({
            message: "New purchase details added.",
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
        const listOfPurchaseInfo = await PurchaseInfo.findAll();
        res.status(200).json(listOfPurchaseInfo);
    } catch (error) {
        res.status(500).send({
            message: "Purchase details cannot be retrieved.",
            error,
        });
    }
});

//get all purchases per order
router.get("/all/:id", async (req, res) => {
    const purchaseID = req.params.id;
    try {
        const purchaseinfoList = await purchaseinfo.findAll({
            where: {PurchaseID: purchaseID},
        });
        res.status(200).json(purchaseinfoList);
    } catch (error) {
        res.status(500).send({
            message: "Purchase per order info cannot be retrieved.",
            error,
        });
    }    
})

//update transaction
router.put("/:id", async (req, res) => {
    try {
        //get the id value
        const id = req.params.id;
        const { purchase_price, purchase_count } = req.body;
        //add updates
        const updatedCustomer = await Customer.update(
            {
                purchase_price: purchase_price,
                purchase_count: purchase_count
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
        const p_info = await PurchaseInfo.destroy({
            where: {id: id}
        })
        res.status(200).send({
            message: "Deleted successfully.",
            PurchaseInfo: p_info
        })
    } catch (error) {
        res.status(500).send({
            message: "Data deletion error.",
            error,
        });
    }
});

module.exports = router;