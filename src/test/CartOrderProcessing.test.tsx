import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { CartProvider, useCart } from '@/contexts/CartContext';

// Test Component to use the Cart context
function TestComponent() {
  const { addItem, items, totalItems, totalPrice } = useCart();

  return (
    <>
      <button
        onClick={() => addItem({
          id: 'service-1',
          title: 'Example Service',
          price: '৳100',
          image: 'example.jpg',
          category: 'Test',
        })}
      >
        Add Example Service
      </button>

      <div data-testid="total-items">{totalItems}</div>
      <div data-testid="total-price">{totalPrice}</div>
    </>
  );
}

describe('Cart Context', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  test('adds item to the cart', () => {
    render(
      <CartProvider>
        <TestComponent />
      </CartProvider>
    );

    const addButton = screen.getByText('Add Example Service');
    fireEvent.click(addButton);

    expect(screen.getByTestId('total-items')).toHaveTextContent('1');
    expect(screen.getByTestId('total-price')).toHaveTextContent('100');
  });

  test('updates total quantity and price', () => {
    render(
      <CartProvider>
        <TestComponent />
      </CartProvider>
    );

    const addButton = screen.getByText('Add Example Service');
    fireEvent.click(addButton);
    fireEvent.click(addButton);

    expect(screen.getByTestId('total-items')).toHaveTextContent('2');
    expect(screen.getByTestId('total-price')).toHaveTextContent('200');
  });
});

