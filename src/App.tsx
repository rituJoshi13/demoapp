import "./App.css";

import Tasks from "./components/Tasks";

function App() {
  return (
    <>
      <main className="mx-auto max-w-2xl ">
        <Tasks doAdd={true} doDelete={true}></Tasks>
      </main>
    </>
  );
}

export default App;
