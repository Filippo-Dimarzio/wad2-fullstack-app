import express from 'express';
import Place from './placeModel';
import asyncHandler from 'express-async-handler';
const router = express.Router(); 

router.get('/', async (req, res) => {
    const filter = { userId: `${req.user._id}` };
    if (req.query.type) filter.type = req.query.type;
    if (req.query.visited) filter.visited = req.query.visited;
    const places = await Place.find(filter);
    res.status(200).json(places);
});

router.get('/:id', async (req, res) => {
    try {
        const place = await Place.findOne({ _id: req.params.id, userId: req.user._id });
        if (place) {
            res.status(200).json(place);
        } else {
            res.status(404).json({ code: 404, msg: 'Unable to find Place' });
        }
    } catch (error) {
        res.status(400).json({ code: 400, msg: 'Invalid Place id' });
    }
});

router.post('/', asyncHandler(async (req, res) => {
    const newPlace = req.body;
    newPlace.userId = req.user._id;
    const place = await Place(newPlace).save();
    res.status(201).json(place);
}));

router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    if (req.body.userId) delete req.body.userId;
    try {
        const result = await Place.updateOne({
            _id: req.params.id,
            userId: req.user._id,
        }, req.body);
        if (result.matchedCount) {
            res.status(200).json({ code: 200, msg: 'Place Updated Successfully' });
        } else {
            res.status(404).json({ code: 404, msg: 'Unable to find Place' });
        }
    } catch (error) {
        res.status(400).json({ code: 400, msg: 'Invalid Place id or details' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const result = await Place.deleteOne({
            _id: req.params.id,
            userId: req.user._id,
        });
        if (result.deletedCount) {
            res.status(204).json();
        } else {
            res.status(404).json({ code: 404, msg: 'Unable to find Place' });
        }
    } catch (error) {
        res.status(400).json({ code: 400, msg: 'Invalid Place id' });
    }
});

export default router;