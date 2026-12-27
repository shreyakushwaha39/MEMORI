const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "MEMORI backend is healthy",
        timestamp: new Date()
    });
});

module.exports = router;