var express = require('express'),
	app = express(),
	port = process.env.PORT || 5000,
	Task = require('./src/models/todoListModel'),
	mongoose = require('mongoose'),
	bodyParser = require('body-parser')

mongoose.Promise = global.Promise
mongoose.connect(process.env.MONGODB_URL)

app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())

var routes = require('./src/routes/todoListRoutes')
routes(app)

app.use(function (req, res) {
	res.status(404).send({ url: req.originalUrl + ' not found' })
})

app.listen(port)

console.log('todo list RESTful API server started on: ' + port)
