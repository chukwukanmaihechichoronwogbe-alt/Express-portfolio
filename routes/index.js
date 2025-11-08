var express = require('express');
var router = express.Router();

function render(res, view, active) {
  res.render(view, { title: "Portfolio", active });
}

router.get('/', (req, res) => render(res, 'index', 'home'));
router.get('/about', (req, res) => render(res, 'about', 'about'));
router.get('/projects', (req, res) => render(res, 'projects', 'projects'));
router.get('/contact', (req, res) => render(res, 'contact', 'contact'));

module.exports = router;
