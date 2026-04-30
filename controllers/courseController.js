const Course = require('../models/Course');

exports.index = async (req, res) => {
  try {
    const courses = await Course.find();
    res.render('courses/index', { courses });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};

exports.new = (req, res) => {
  res.render('courses/new');
};

exports.create = async (req, res) => {
  try {
    const { courseName, price, image, duration, courseStartDate } = req.body;
    const newCourse = new Course({
      courseName, price, image, duration, courseStartDate
    });
    await newCourse.save();
    res.redirect('/courses');
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error while creating course');
  }
};

exports.show = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).send('Course not found');
    res.render('courses/show', { course });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};

exports.edit = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).send('Course not found');
    res.render('courses/edit', { course });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};

exports.update = async (req, res) => {
  try {
    const { price, image, duration, courseStartDate } = req.body;
    // Note: We deliberately exclude courseName as per requirements that it cannot be edited
    await Course.findByIdAndUpdate(req.params.id, {
      price, image, duration, courseStartDate
    });
    res.redirect('/courses');
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};

exports.delete = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.redirect('/courses');
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};
