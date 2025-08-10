export default function Popup() {
  return (
    <div className='p-4 bg-white text-gray-900'>
      <h1 className='text-xl font-bold'>Bolderplace</h1>
      <p className='mt-2'>CRXJS + Vite + React + Tailwind</p>
      <button
        className='mt-4 rounded-xl px-4 py-2 bg-blue-600 text-white hover:bg-blue-700'
        onClick={() => chrome.tabs.create({ url: 'chrome://extensions' })}
      >
        Open Extensions
      </button>
    </div>
  );
}
