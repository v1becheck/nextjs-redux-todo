import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store, persistor } from '../redux/store';
import { PersistGate } from 'redux-persist/integration/react';
import TodoList from '../components/TodoList';

export default function TestPage() {
  return (
    <div className='p-8'>
      <h1 className='text-2xl font-bold mb-4'>Test Page</h1>
      <p className='mb-4'>
        This is a test page to verify your Todo app components are working.
      </p>

      <div className='border p-4 rounded'>
        <h2 className='text-lg font-semibold mb-2'>TodoList Component Test:</h2>
        <Provider store={store}>
          <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
            <TodoList />
          </PersistGate>
        </Provider>
      </div>

      <div className='mt-4 text-sm text-gray-600'>
        <p>
          You can access this test page at: <code>/test</code>
        </p>
      </div>
    </div>
  );
}
