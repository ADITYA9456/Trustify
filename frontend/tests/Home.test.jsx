import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Home from '../pages/Home';

describe('Home Component', () => {
  it('renders the home page', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    expect(screen.getByText(/Welcome to/i)).toBeInTheDocument();
    expect(screen.getByText(/StoreRating/i)).toBeInTheDocument();
  });

  it('has Get Started and Sign In buttons', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    expect(screen.getByText('Get Started')).toBeInTheDocument();
    expect(screen.getByText('Sign In')).toBeInTheDocument();
  });
});
