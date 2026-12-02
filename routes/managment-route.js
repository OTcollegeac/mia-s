const router = require('express').Router();
const {addProduct, getAllProducts} = require('../dbhandler')


router.get('/', async (req, res) => {
  const products = getAllProducts();
  console.log(products);
  res.render('content/manage', { products });
  console.log(`Rendered Management Successfully to Client 📄✅`);
});

router.post('/', async (req, res) => {
  // Handle POST request logic here
  console.log('Received POST request to /management');
  console.log ('Request body:', req.body);
  addProduct(req.body.name,req.body.description,req.body.image,req.body.imageAlt,req.body.status,req.body.price)
  res.status(200).send('POST request received');
});

module.exports = router;