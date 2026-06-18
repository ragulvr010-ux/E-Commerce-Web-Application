const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String },
      stock: { type: Number, default: 0 },
      rating: { type: Number, default: 0 },
      ratingsCount: { type: Number, default: 0 },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
