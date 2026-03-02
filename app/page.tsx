//app/page.tsx
'use client';
import React from 'react';
import Link from 'next/link';
import { Container, Typography, Stack, Button } from '@mui/material';

export default function Home() {
  return (
    <Container sx={{ paddingTop: 5 }}>
      <Typography variant="h3" gutterBottom>
        Welcome, Task Management Project
      </Typography>

      <Stack direction="row" spacing={2} mt={3}>
        <Link href="/add-task" passHref>
          <Button variant="contained" color="primary">Add Tasks</Button>
        </Link>
        <Link href="/view-task" passHref>
          <Button variant="contained" color="secondary">View Tasks</Button>
        </Link>
        <Link href="/update-task" passHref>
          <Button variant="contained" color="warning">Update Tasks</Button>
        </Link>
        <Link href="/delete-task" passHref>
          <Button variant="contained" color="error">Delete Tasks</Button>
        </Link>
      </Stack>
    </Container>
  );
}