const router = require('express').Router();
const productRouter = require('./product-route.js');



router.get('/', async (req, res) => {
  res.render('content/index');
  console.log(`Rendered Index Successfully to Client 📄✅`);
});
router.use('/products', productRouter);

module.exports = router;