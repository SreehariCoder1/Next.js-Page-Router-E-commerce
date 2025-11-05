import { createAsyncThunk } from '@reduxjs/toolkit';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, thunkAPI) => {
    // Mock valid credentials
    const validEmail = 'thengacart@example.com';
    const validPassword = 'Thenga@123';

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (
      credentials.email === validEmail &&
      credentials.password === validPassword
    ) {
      // Mock user data
      return { email: validEmail, name: 'Test User' };
    } else {
      return thunkAPI.rejectWithValue('Invalid email or password');
    }
  }
);