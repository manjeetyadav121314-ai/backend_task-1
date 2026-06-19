const express = require("express");
const postModel = require("./models/post.model");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.post("/address", async (req, res) => {
    await postModel.create(
        {
            fullName: req.body.fullName,
            mobileNumber: req.body.mobileNumber,
            Email: req.body.Email,
            Pincode: req.body.Pincode,
            City: req.body.City,
            District: req.body.District,
            State: req.body.State,
            Country: req.body.Country
        }

    )
    res.status(201).json({
        message: "post create successfuilly"
    })
})

app.get("/Address", async (req, res) => {
    const post = await postModel.find()

    res.status(200).json({
        message: "post Fatch successfully",
        post: post
    })
})



module.exports = app
