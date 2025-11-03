// src/features/feedbackslice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  feedbacks: []
};

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState,
  reducers: {
    addFeedback: (state, action) => {
      state.feedbacks.push(action.payload);
    },
    removeFeedback: (state, action) => {
      state.feedbacks = state.feedbacks.filter(f => f.id !== action.payload);
    }
  }
});

// Export actions (named exports)
export const { addFeedback, removeFeedback } = feedbackSlice.actions;

// Export reducer as default
export default feedbackSlice.reducer;
