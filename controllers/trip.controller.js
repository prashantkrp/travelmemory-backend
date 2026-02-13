const Trip = require("../models/trip.model");

exports.tripAdditionController = async (req, res) => {
  try {
    const newTrip = new Trip(req.body);
    const savedTrip = await newTrip.save();
    res.status(201).json(savedTrip);
  } catch (error) {
    console.log(error);
    res.status(500).send("SOMETHING WENT WRONG");
  }
};

exports.getTripDetailsController = async (req, res) => {
  try {
    const trips = await Trip.find();
    res.status(200).json(trips);
  } catch (error) {
    res.status(500).send("SOMETHING WENT WRONG");
  }
};

exports.getTripDetailsByIdController = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    res.status(200).json(trip);
  } catch (error) {
    res.status(500).send("SOMETHING WENT WRONG");
  }
};

