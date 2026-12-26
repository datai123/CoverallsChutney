// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CoverallsChutney title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CoverallsChutney/i);
    expect(titleElement).toBeInTheDocument();
});
