


const express = require('express');
const path = require('path');

const indexRouter = require('./routes/index-route.js');
const aboutRouter = require('./routes/about-route.js')
const managementRouter = require('./routes/managment-route.js');


const app = express();

const port = 8080;
const publicDirectory = path.join(__dirname, 'public');

//app.set('trust proxy', '172.22.0.0/16'); only applicable with caddy container



app.disable('x-powered-by');
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));


app.use(express.static(publicDirectory));
app.use(express.json());


app.use('/', indexRouter);
app.use('/about',aboutRouter);
app.use('/management', managementRouter);

app.use('/protected/manage.js',express.static(path.join(__dirname, '/protected/manage.js')));





app.use((req, res) => {
  res.status(404).render('status/404');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`http://127.0.0.1:${port}`);
});
