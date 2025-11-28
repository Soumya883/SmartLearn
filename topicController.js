const Topic = require('../models/Topic');

exports.createTopic = async (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ message: 'Title required' });
  try {
    const topic = await Topic.create({ user: req.user._id, title, description });
    res.status(201).json(topic);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getTopics = async (req, res) => {
  try {
    const topics = await Topic.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(topics);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateTopic = async (req, res) => {
  const { id } = req.params;
  try {
    const topic = await Topic.findById(id);
    if (!topic) return res.status(404).json({ message: 'Topic not found' });
    if (topic.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    const { title, description, status } = req.body;
    topic.title = title ?? topic.title;
    topic.description = description ?? topic.description;
    topic.status = status ?? topic.status;
    await topic.save();
    res.json(topic);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteTopic = async (req, res) => {
  const { id } = req.params;
  try {
    const topic = await Topic.findById(id);
    if (!topic) return res.status(404).json({ message: 'Topic not found' });
    if (topic.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    await topic.deleteOne();
    res.json({ message: 'Topic removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
