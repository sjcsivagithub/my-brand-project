import Header from "./components/Header/Header";

function App() {
  return (
    <>
      <Header />

      {/* Push content below fixed header */}
      <main className="pt-[64px]">
        <h1 className="p-4">Page Content</h1>
      </main>
    </>
  );
}

export default App;
