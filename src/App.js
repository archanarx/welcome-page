import { useEffect } from "react";

function App() {

  // Runs only once when the page loads
  useEffect(() => {
    console.log("Welcome message displayed.");
  }, []);

  return (
    <div className="container mt-5">
      <div className="card text-center p-4 shadow">
        <h2 className="text-primary">
          Hello, user! Welcome to our site.
        </h2>
      </div>
    </div>
  );
}

export default App;
