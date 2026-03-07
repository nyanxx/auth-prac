const App = () => {
  return (
    <>
      <header className="bg-blue-600 text-white p-4 shadow-md font-semibold">
        <h1 className="text-xl">Auth Practice</h1>
      </header>
      <main className="p-4 flex  justify-center items-center">
        <div className="flex flex-col justify-center items-center bg-gray-300 p-5 rounded-2xl">
          <div className="text-2xl font-bold mb-2">Not loged</div>
          <button className="mb-2 hover:underline cursor-pointer">sign in </button>
          <button className="hover:underline cursor-pointer">sign up</button>
        </div>
      </main >
      <footer className="bg-gray-800 text-white p-4 mt-auto">
        <p>&copy; 2026 Auth Practice</p>
      </footer>
    </>
  )
}

export default App