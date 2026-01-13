const express = require('express');
const Todo = require('../models/Todo');

const router = express.Router();

// 할 일 목록 조회 라우터 (반드시 /:id 라우터보다 먼저 정의)
// GET /api/todos
router.get('/', async (req, res) => {
  try {
    console.log('GET /api/todos 요청 받음');
    // 최신 순으로 정렬 (createdAt 기준 내림차순)
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    console.error('할 일 목록 조회 중 오류:', error);
    res.status(500).json({ error: '할 일 목록 조회에 실패했습니다.' });
  }
});

// 할 일 생성 라우터
// POST /api/todos
router.post('/', async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'title은 필수입니다.' });
    }

    const todo = new Todo({
      title,
      description,
      dueDate,
    });

    const saved = await todo.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error('할 일 생성 중 오류:', error);
    res.status(500).json({ error: '할 일 생성에 실패했습니다.' });
  }
});

// 특정 할 일 상세 조회
// GET /api/todos/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({ error: '해당 할 일을 찾을 수 없습니다.' });
    }

    res.json(todo);
  } catch (error) {
    console.error('할 일 상세 조회 중 오류:', error);
    res.status(500).json({ error: '할 일 상세 조회에 실패했습니다.' });
  }
});

// 특정 할 일 수정 (내용/설명/기한 등)
// PATCH /api/todos/:id
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, dueDate, done } = req.body;

    const updateFields = {};
    if (title !== undefined) updateFields.title = title;
    if (description !== undefined) updateFields.description = description;
    if (dueDate !== undefined) updateFields.dueDate = dueDate;
    if (done !== undefined) updateFields.done = done;

    const updated = await Todo.findByIdAndUpdate(id, updateFields, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ error: '해당 할 일을 찾을 수 없습니다.' });
    }

    res.json(updated);
  } catch (error) {
    console.error('할 일 수정 중 오류:', error);
    res.status(500).json({ error: '할 일 수정에 실패했습니다.' });
  }
});

// 특정 할 일 완료 상태 토글
// PATCH /api/todos/:id/toggle
router.patch('/:id/toggle', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({ error: '해당 할 일을 찾을 수 없습니다.' });
    }

    todo.done = !todo.done;
    const saved = await todo.save();

    res.json(saved);
  } catch (error) {
    console.error('할 일 완료 토글 중 오류:', error);
    res.status(500).json({ error: '할 일 완료 토글에 실패했습니다.' });
  }
});

// 특정 할 일 삭제
// DELETE /api/todos/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Todo.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: '해당 할 일을 찾을 수 없습니다.' });
    }

    res.json(deleted);
  } catch (error) {
    console.error('할 일 삭제 중 오류:', error);
    res.status(500).json({ error: '할 일 삭제에 실패했습니다.' });
  }
});

module.exports = router;

