const Offer = require('../models/Offer');

// @desc    Get all offers
// @route   GET /api/offers
// @access  Public
exports.getOffers = async (req, res) => {
    try {
        const query = {};
        
        // Filter by active status if requested (e.g. for customer site)
        if (req.query.active === 'true') {
            query.isActive = true;
            // Also filter out expired ones for active=true request
            query.endDate = { $gte: new Date() };
        }

        const offers = await Offer.find(query).sort({ displayPriority: -1, createdAt: -1 });
        res.status(200).json(offers);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching offers', error: error.message });
    }
};

// @desc    Get single offer
// @route   GET /api/offers/:id
// @access  Public
exports.getOffer = async (req, res) => {
    try {
        const offer = await Offer.findById(req.params.id);
        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }
        res.status(200).json(offer);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching offer', error: error.message });
    }
};

// @desc    Create new offer
// @route   POST /api/offers
// @access  Private/Admin
exports.createOffer = async (req, res) => {
    try {
        // Auto-generate offerId if not provided
        const offerData = { ...req.body };
        if (!offerData.offerId) {
            offerData.offerId = 'OFF-' + Math.random().toString(36).substr(2, 6).toUpperCase();
        }

        const offer = await Offer.create(offerData);
        res.status(201).json(offer);
    } catch (error) {
        res.status(400).json({ message: 'Error creating offer', error: error.message });
    }
};

// @desc    Update offer
// @route   PUT /api/offers/:id
// @access  Private/Admin
exports.updateOffer = async (req, res) => {
    try {
        const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }
        
        res.status(200).json(offer);
    } catch (error) {
        res.status(400).json({ message: 'Error updating offer', error: error.message });
    }
};

// @desc    Delete offer
// @route   DELETE /api/offers/:id
// @access  Private/Admin
exports.deleteOffer = async (req, res) => {
    try {
        const offer = await Offer.findByIdAndDelete(req.params.id);
        
        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }
        
        res.status(200).json({ message: 'Offer removed successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting offer', error: error.message });
    }
};

// @desc    Update offer status (Enable/Disable)
// @route   PATCH /api/offers/:id/status
// @access  Private/Admin
exports.updateOfferStatus = async (req, res) => {
    try {
        const { isActive } = req.body;
        
        if (isActive === undefined) {
            return res.status(400).json({ message: 'Please provide isActive status' });
        }

        const offer = await Offer.findByIdAndUpdate(
            req.params.id, 
            { isActive }, 
            { new: true }
        );
        
        if (!offer) {
            return res.status(404).json({ message: 'Offer not found' });
        }
        
        res.status(200).json(offer);
    } catch (error) {
        res.status(400).json({ message: 'Error updating status', error: error.message });
    }
};
