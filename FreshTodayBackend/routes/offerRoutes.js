const express = require('express');
const {
    getOffers,
    getOffer,
    createOffer,
    updateOffer,
    deleteOffer,
    updateOfferStatus
} = require('../controllers/offerController');

const router = express.Router();

router.route('/')
    .get(getOffers)
    .post(createOffer);

router.route('/:id')
    .get(getOffer)
    .put(updateOffer)
    .delete(deleteOffer);

router.route('/:id/status')
    .patch(updateOfferStatus);

module.exports = router;
