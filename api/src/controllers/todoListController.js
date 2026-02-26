'use strict'

var mongoose = require('mongoose')
var Task = mongoose.model('Tasks')

// GET all
exports.list_all_tasks = async function (req, res) {
	try {
		const tasks = await Task.find({})
		res.json(tasks)
	} catch (err) {
		res.status(500).json(err)
	}
}

// CREATE
exports.create_a_task = async function (req, res) {
	try {
		const new_task = await Task.create(req.body)
		res.status(201).json(new_task)
	} catch (err) {
		res.status(500).json(err)
	}
}

// READ one
exports.read_a_task = async function (req, res) {
	try {
		const task = await Task.findById(req.params.taskId)
		if (!task) {
			return res.status(404).json({ message: 'Task not found' })
		}
		res.json(task)
	} catch (err) {
		res.status(500).json(err)
	}
}

// UPDATE
exports.update_a_task = async function (req, res) {
	try {
		const task = await Task.findByIdAndUpdate(req.params.taskId, req.body, { new: true })
		if (!task) {
			return res.status(404).json({ message: 'Task not found' })
		}
		res.json(task)
	} catch (err) {
		res.status(500).json(err)
	}
}

// DELETE
exports.delete_a_task = async function (req, res) {
	try {
		const task = await Task.findByIdAndDelete(req.params.taskId)
		if (!task) {
			return res.status(404).json({ message: 'Task not found' })
		}
		res.json({ message: 'Task successfully deleted' })
	} catch (err) {
		res.status(500).json(err)
	}
}
