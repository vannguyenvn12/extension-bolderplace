export default function Widget() {
  return (
    <button
      className='px-3 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow-lg'
      onClick={() => alert('Hello from Bolderplace!')}
    >
      Bolderplace
    </button>
  );
}
