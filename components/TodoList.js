import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, removeTodo } from '../redux/action';

const TodoList = () => {
  const [inputEvent, setInputEvent] = useState('');
  const dispatch = useDispatch();
  const selector = useSelector((state) => state.todoReducer.list);

  const handleSubmit = () => {
    if (inputEvent.trim() === '') return;
    dispatch(addTodo(inputEvent));
    setInputEvent('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className='flex flex-col gap-4 p-4 sm:p-6 lg:p-8 rounded-lg shadow-lg space-y-4 sm:space-y-6 lg:space-y-8 w-full max-w-md sm:max-w-lg lg:max-w-2xl mx-auto bg-white'>
      <h2 className='flex justify-center font-bold text-orange-300 text-lg sm:text-xl lg:text-2xl'>
        TODO
      </h2>
      <div className='flex flex-col sm:flex-row gap-2 sm:gap-4'>
        <input
          type='text'
          onChange={(e) => setInputEvent(e.target.value)}
          onKeyDown={handleKeyDown}
          value={inputEvent}
          placeholder='Add new todo'
          className='flex-1 pl-3 sm:pl-4 p-2 sm:p-3 border-2 border-orange-200 rounded-md outline-orange-200 text-sm sm:text-base w-full'
        />
        <button
          onClick={handleSubmit}
          className='px-4 py-2 sm:py-3 bg-orange-300 text-white rounded-md hover:bg-orange-400 transition-colors duration-200 text-sm sm:text-base font-medium whitespace-nowrap'
        >
          Add
        </button>
      </div>

      <div className='space-y-2 sm:space-y-3'>
        {selector.map((item) => {
          return (
            <div
              key={item.id}
              className='flex justify-between items-center border-b border-orange-100 py-2 sm:py-3'
            >
              <p className='font-normal italic text-sm sm:text-base flex-1 mr-2 break-words'>
                {item.data}
              </p>
              <button
                onClick={() => dispatch(removeTodo(item.id))}
                className='px-2 sm:px-3 py-1 sm:py-2 rounded-md text-gray-500 hover:text-orange-400 hover:bg-orange-50 transition-colors duration-200 text-sm sm:text-base font-medium'
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TodoList;
