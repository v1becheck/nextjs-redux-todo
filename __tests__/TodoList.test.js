import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store, persistor } from '../redux/store';
import { PersistGate } from 'redux-persist/integration/react';
import TodoList from '../components/TodoList';

describe('TodoList Component', () => {
  const renderWithProvider = (component) => {
    return render(
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          {component}
        </PersistGate>
      </Provider>
    );
  };

  it('renders without crashing', () => {
    renderWithProvider(<TodoList />);
    expect(screen.getByText('TODO')).toBeInTheDocument();
  });

  it('renders the input field', () => {
    renderWithProvider(<TodoList />);
    expect(screen.getByPlaceholderText('Add new todo')).toBeInTheDocument();
  });

  it('can add a new todo', () => {
    renderWithProvider(<TodoList />);
    const input = screen.getByPlaceholderText('Add new todo');
    const addButton = screen.getByText('Add');

    fireEvent.change(input, { target: { value: 'Test todo' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Test todo')).toBeInTheDocument();
  });

  it('can remove a todo', () => {
    renderWithProvider(<TodoList />);
    const input = screen.getByPlaceholderText('Add new todo');
    const addButton = screen.getByText('Add');

    // Add a todo first
    fireEvent.change(input, { target: { value: 'Todo to remove' } });
    fireEvent.click(addButton);

    // Find and click the remove button
    const removeButton = screen.getByText('✕');
    fireEvent.click(removeButton);

    expect(screen.queryByText('Todo to remove')).not.toBeInTheDocument();
  });
});
