const express = require('express');
const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');

const router = express.Router();
const dataFile = path.join(__dirname, '../../data/tasks.json');

function readTasks() {
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
}

function writeTasks(tasks) {
  fs.writeFileSync(dataFile, JSON.stringify(tasks, null, 2) + '\n');
}

function validTask(task) {
  return typeof task.title === 'string' && task.title.trim() &&
    typeof task.description === 'string' && task.description.trim() &&
    typeof task.assignee === 'string' && task.assignee.trim() &&
    ['low', 'medium', 'high'].includes(task.priority) &&
    ['pending', 'in-progress', 'completed'].includes(task.status);
}

router.get('/', (req, res) => {
  res.json(readTasks());
});

router.get('/:id', (req, res) => {
  const task = readTasks().find(item => item.id === req.params.id);
  if (!task) return res.status(404).json({ message: 'Görev bulunamadı.' });
  res.json(task);
});

router.post('/', (req, res) => {
  const { title, description, assignee, priority = 'medium', status = 'pending' } = req.body || {};
  const task = { id: randomUUID(), title, description, assignee, priority, status, createdAt: new Date().toISOString() };
  if (!validTask(task)) {
    return res.status(400).json({ message: 'Başlık, açıklama ve atanan kişi zorunludur. Öncelik ve durum geçerli değerlerden seçilmelidir.' });
  }
  const tasks = readTasks();
  tasks.push(task);
  writeTasks(tasks);
  res.status(201).json(task);
});

router.put('/:id', (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex(item => item.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Görev bulunamadı.' });

  // Sadece görev alanlarını güncelliyoruz; kimlik ve oluşturulma tarihi değişmez.
  const { title, description, assignee, priority, status } = req.body || {};
  const updated = { ...tasks[index], title, description, assignee, priority, status };
  if (!validTask(updated)) {
    return res.status(400).json({ message: 'Başlık, açıklama, atanan kişi, öncelik ve durum geçerli olmalıdır.' });
  }
  tasks[index] = updated;
  writeTasks(tasks);
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex(item => item.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Görev bulunamadı.' });
  tasks.splice(index, 1);
  writeTasks(tasks);
  res.status(204).send();
});

module.exports = router;
