const Dog = require("../models/Dog");

// CREATE DOG
const createDog = async (req, res) => {
    try {

        console.log("BODY =", req.body);
        console.log("FILE =", req.file);

        if (!req.body) {
            return res.status(400).json({
                message: "req.body is undefined"
            });
        }

        const name = req.body.name;
        const breed = req.body.breed;
        const age = req.body.age;
        const gender = req.body.gender;
        const description = req.body.description;

        const dog = await Dog.create({
            name,
            breed,
            age,
            gender,
            description,
            image: req.file ? req.file.path : ""
        });

        res.status(201).json(dog);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL DOGS
const getAllDogs = async (req, res) => {
    try {

        const dogs = await Dog.find();

        res.status(200).json(dogs);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// GET DOG BY ID
const getDogById = async (req, res) => {
    try {

        const dog = await Dog.findById(req.params.id);

        if (!dog) {
            return res.status(404).json({
                message: "Dog not found"
            });
        }

        res.status(200).json(dog);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE DOG
const updateDog = async (req, res) => {
    try {

        const dog = await Dog.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!dog) {
            return res.status(404).json({
                message: "Dog not found"
            });
        }

        res.status(200).json(dog);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE DOG
const deleteDog = async (req, res) => {
    try {

        const dog = await Dog.findByIdAndDelete(req.params.id);

        if (!dog) {
            return res.status(404).json({
                message: "Dog not found"
            });
        }

        res.status(200).json({
            message: "Dog deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createDog,
    getAllDogs,
    getDogById,
    updateDog,
    deleteDog
};