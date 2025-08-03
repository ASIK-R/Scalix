import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import Services from '../pages/Services'; // Adjusted based on your project structure

describe('Service Search and Filtering', () => {
  test('displays all services by default', () => {
    render(<Services />);

    const serviceCards = screen.getAllByTestId('service-card');
    expect(serviceCards.length).toBeGreaterThan(0); // Assumes there is at least one service
  });

  test('filters services based on criteria', () => {
    render(<Services />);

    const filterInput = screen.getByPlaceholderText('Search services');
    fireEvent.change(filterInput, { target: { value: 'Example Service' } });

    const filteredServices = screen.getAllByTestId('service-card');
    expect(filteredServices.length).toBe(1); // Assuming 'Example Service' is a unique match
    expect(filteredServices[0]).toHaveTextContent('Example Service');
  });
});

