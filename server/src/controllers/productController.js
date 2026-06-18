const Product = require('../models/Product');

exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

exports.getProducts = async (req, res, next) => {
  try {
    let { page = 1, limit = 10, search = '', category, sort } = req.query;
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;
    const q = { name: { $regex: search, $options: 'i' } };
    if (category) q.category = category;
    const skip = (page - 1) * limit;
    let query = Product.find(q).skip(skip).limit(limit);
    if (sort === 'price_asc') query = query.sort({ price: 1 });
    else if (sort === 'price_desc') query = query.sort({ price: -1 });

    const [items, total] = await Promise.all([
      query.exec(),
      Product.countDocuments(q),
    ]);
    res.json({ items, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

exports.searchProducts = async (req, res, next) => {
  try {
    let { q = '', category, minPrice, maxPrice, sort = '', page = 1, limit = 12 } = req.query;
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 12;

    const or = [];
    if (q) {
      const regex = { $regex: q, $options: 'i' };
      or.push({ name: regex }, { description: regex }, { category: regex });
    }

    const filter = or.length ? { $or: or } : {};
    if (category) filter.category = category;
    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);

    const skip = (page - 1) * limit;
    let query = Product.find(filter).skip(skip).limit(limit);

    if (sort === 'price_asc') query = query.sort({ price: 1 });
    else if (sort === 'price_desc') query = query.sort({ price: -1 });
    else if (sort === 'newest') query = query.sort({ createdAt: -1 });

    const [items, total] = await Promise.all([
      query.exec(),
      Product.countDocuments(filter),
    ]);

    res.json({ items, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};
