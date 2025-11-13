const express = require('express');
const { getAllUsers, findUser, createUser, deleteUser, updateUser } = require('../controllers/user.controller');
const router = express.Router();

router.get("/", getAllUsers);
router.get("/:id", findUser);
router.post("/", createUser);
router.patch("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;