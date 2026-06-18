const axios = require("axios");

// GET ALL BREEDS
const getBreeds = async (req, res) => {
    try {

        const response = await axios.get(
            "https://dog.ceo/api/breeds/list/all"
        );

        res.status(200).json(response.data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// RANDOM DOG IMAGE
const getRandomDog = async (req, res) => {
    try {

        const response = await axios.get(
            "https://dog.ceo/api/breeds/image/random"
        );

        res.status(200).json(response.data);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getBreeds,
    getRandomDog
};