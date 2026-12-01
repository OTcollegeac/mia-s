const router = require('express').Router();



router.get('/', async (req, res) => {
  res.render('content/manage');
  console.log(`Rendered Management Successfully to Client 📄✅`);
});

router.post('/', async (req, res) => {
  // Handle POST request logic here
  console.log('Received POST request to /management');
  console.log ('Request body:', req.body);
  res.status(200).send('POST request received');
});

module.exports = router;