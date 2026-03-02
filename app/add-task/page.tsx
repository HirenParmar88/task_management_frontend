'use client';
import React, { useState } from 'react';
import { Container, TextField, Button, Typography, MenuItem, Stack } from '@mui/material';
import axios from 'axios';

export default function AddTask() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Todo');

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://localhost:5000/tasks', {
        title,
        description,
        status,
      });
      alert('Task added successfully!');
      setTitle('');
      setDescription('');
      setStatus('Todo');
    } catch (err) {
      console.error(err);
      alert('Failed to add task');
    }
  };

  return (
    <Container sx={{ pt: 5, maxWidth: 600 }}>
      <Typography variant="h4" gutterBottom>Add Task</Typography>

      <Stack spacing={2}>
        <TextField
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
        />
        <TextField
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={4}
          fullWidth
        />
        <TextField
          select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          fullWidth
        >
          <MenuItem value="Todo">Todo</MenuItem>
          <MenuItem value="In Progress">In Progress</MenuItem>
          <MenuItem value="Done">Done</MenuItem>
        </TextField>

        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Add Task
        </Button>
      </Stack>
    </Container>
  );
}