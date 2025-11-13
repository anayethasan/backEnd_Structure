const {v4 : uuidv4} = require('uuid');
const User = require('../models/user.model');

const getAllUsers = async (req, res) => {
   try {
    const users = await User.find();
    res.status(200).json(users);
   } catch (error) {
    res.status(500).send(error.message);
   }
};

const findUser = async (req, res) => {
  try {
    const user = await User.findOne({ id: req.params.id });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const createUser = async (req, res) => {
   try {
     const newUser = new User({
        id: uuidv4(),
        name: req.body.name,
        age: Number( req.body.age )
    })
    await newUser.save();
    res.status(201).json(newUser);
   } catch (error) {
        res.status(500).send(error.message);
   }
};
const updateUser = async (req, res) => {
    try {
        const user = await User.findOne({ id: req.params.id });
        if (!user) {
        return res.status(404).json({ message: "User not found" });
        }
        user.name = req.body.name;
        user.age = Number( req.body.age );
        await user.save();
        res.status(200).json(user);
   } catch (error) {
        res.status(500).send(error.message);
   }
};
const deleteUser = async (req, res) => {
   try {
    const user = await User.deleteOne({ id: req.params.id });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).send(`<h1>User is deleted successfully</h1>`);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = {getAllUsers, findUser, createUser, updateUser, deleteUser};