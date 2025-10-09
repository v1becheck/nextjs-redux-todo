import TodoList from '../components/TodoList';

export default function Home() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8'>
      <TodoList />
    </div>
  );
}
