const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
    offerId: {
        type: String,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: [true, 'Offer title is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },
    bannerImage: {
        type: String,
        default: ''
    },
    productImage: {
        type: String,
        default: ''
    },
    discount: {
        type: Number,
        required: [true, 'Discount percentage or amount is required']
    },
    couponCode: {
        type: String,
        uppercase: true,
        trim: true,
        default: ''
    },
    minimumAmount: {
        type: Number,
        default: 0
    },
    offerType: {
        type: String,
        enum: ['Festival Offer', 'Weekend Offer', 'Daily Offer', 'Flash Sale', 'Buy One Get One', 'Combo Offer', 'Free Delivery', 'New Customer Offer'],
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    displayPriority: {
        type: Number,
        default: 0
    }
}, { timestamps: true }); // automatically adds createdAt and updatedAt

module.exports = mongoose.model('Offer', offerSchema);
