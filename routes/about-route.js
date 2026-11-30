const router = require('express').Router();



router.get('/', async (req, res) => {
  res.render('content/about');
  console.log(`Rendered Index Successfully to Client 📄✅`);
});

module.exports = router;