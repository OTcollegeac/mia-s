const router = require('express').Router();
const {getAllProducts} = require('../dbhandler');


router.get('/', async (req, res) => {
    products = getAllProducts()
    console.log(products)

    console.log(`Rendered Products Successfully to Client 📄✅`);
    res.render('content/products', {products: await products});
});

router.post('/', (req,res) => {
    console.log(req.body)
})
module.exports = router;