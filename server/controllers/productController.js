import ProductModel from '../models/Product.js'; 

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        const products = await ProductModel.find();
        // Respond with a status of 200 (OK) and the array of products
        res.status(200).json(products);
    } catch (error) {
        // Use 500 status for internal server errors
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.id);

        if (!product) {
            // If no product is found with that ID, return a 404 Not Found
            return res.status(404).json({ message: "Product not found" });
        }

        // Respond with the specific product data
        res.status(200).json(product);
        
    } catch (error) {
        res.status(500).json({ message: "Error fetching product: " + error.message });
    }
};

// Export both functions so they can be imported by the routes file
export { 
    getProducts, 
    getProductById 
};
