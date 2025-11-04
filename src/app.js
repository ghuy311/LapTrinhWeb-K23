import express from 'express'
import { engine } from 'express-handlebars'

const app = express();
const PORT = process.env.PORT || 5000

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use('/static', express.static('static'))
app.use(express.urlencoded({
  extended: true
}))

app.get('/', function (req, res) {
  res.render('home')
});

app.listen(PORT, function () {
  console.log(`Server is running on http://localhost:${PORT}`)
});