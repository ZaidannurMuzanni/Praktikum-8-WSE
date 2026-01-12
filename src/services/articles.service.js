const Article = require("../repositories/articles.repo");

async function getAll() {
  return Article.find().sort({ createdAt: -1 });
}

async function getById(id) {
  return Article.findById(id);
}

async function create(data) {
  return Article.create(data);
}

async function update(id, data) {
  return Article.findByIdAndUpdate(id, data, { new: true });
}

async function remove(id) {
  return Article.findByIdAndDelete(id);
}

module.exports = { getAll, getById, create, update, remove };
