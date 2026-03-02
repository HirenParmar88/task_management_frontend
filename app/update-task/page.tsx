'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Typography, Stack, TextField, MenuItem, Button, Select, FormControl, InputLabel } from '@mui/material';

export default function UpdateTask() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Todo');

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/tasks');
    setTasks(res.data.data || res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    if (selectedId) {
      const task = tasks.find((t) => t._id === selectedId);
      if (task) {
        setTitle(task.title);
        setDescription(task.description);
        setStatus(task.status);
      }
    }
  }, [selectedId]);

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:5000/tasks/${selectedId}`, {
        title,
        description,
        status,
      });
      alert('Task updated successfully!');
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert('Failed to update task');
    }
  };

  return (
    <Container sx={{ pt: 5, maxWidth: 600 }}>
      <Typography variant="h4" gutterBottom>Update Task</Typography>

      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Select Task</InputLabel>
        <Select value={selectedId} label="Select Task" onChange={(e) => setSelectedId(e.target.value)}>
          {tasks.map((t) => (
            <MenuItem key={t._id} value={t._id}>
              {t.title}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {selectedId && (
        <Stack spacing={2}>
          <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} fullWidth />
          <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} multiline rows={4} fullWidth />
          <TextField select label="Status" value={status} onChange={(e) => setStatus(e.target.value)} fullWidth>
            <MenuItem value="Todo">Todo</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Done">Done</MenuItem>
          </TextField>
          <Button variant="contained" color="primary" onClick={handleUpdate}>Update Task</Button>
        </Stack>
      )}
    </Container>
  );
}