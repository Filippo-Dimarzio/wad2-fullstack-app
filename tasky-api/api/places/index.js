import express from 'express';
import Place from './placeModel';
import asyncHandler from 'express-async-handler';
const router = express.Router(); 

router.get('/', async (req, res) => {
    const places = await Place.find({ userId: `${req.user._id}`});
    res.status(200).json(places);
});

router.post('/', asyncHandler(async (req, res) => {
    const newPlace = req.body;
    newPlace.userId = req.user._id;
    const place = await Place(newPlace).save();
    res.status(201).json(place);
}));

export default router;