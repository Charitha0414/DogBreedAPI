const express = require("express");

const router = express.Router();

const {
    getBreeds,
    getRandomDog
} = require("../controllers/dogApiController");

router.get("/breeds", getBreeds);

router.get("/random", getRandomDog);

module.exports = router;