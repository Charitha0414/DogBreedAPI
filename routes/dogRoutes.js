const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
    createDog,
    getAllDogs,
    getDogById,
    updateDog,
    deleteDog
} = require("../controllers/dogController");

// CREATE

router.post("/", upload.single("image"), createDog);
// READ ALL
router.get("/", getAllDogs);

// READ ONE
router.get("/:id", getDogById);

// UPDATE
router.put("/:id", updateDog);

// DELETE
router.delete("/:id", deleteDog);

module.exports = router;