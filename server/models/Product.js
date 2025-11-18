// models/Product.js
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter product name"],
        trim: true, 
        maxLength: [100, "Product name cannot exceed 100 characters"]
    },
    price: {
        type: Number,
        required: [true, "Please enter product price"],
        default: 0.0
    },
    description: {
        type: String,
        required: [true, "Please enter product description"]
    },
    image: { 
        type: String, 
        required: true, // A single URL is now required
    },
    category: {
        type: String,
        required: [true, "Please select category for this product"]
    }
}, { 
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

const ProductModel = mongoose.model("Product", productSchema);

export default ProductModel;
