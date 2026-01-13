// App.jsx
// Fetch data → store in Redux → render UI

import Header from "./components/Header/Header";
import useHeaderData from "./hooks/useHeaderData";
import { useDispatch } from "react-redux";
import { setHeaderData } from "./store/headerSlice";
import { useEffect } from "react";

function App() {
  const dispatch = useDispatch();
  const { data, loading, error } = useHeaderData();

  useEffect(() => {
    if (data) {
      dispatch(setHeaderData(data)); // store in Redux
    }
  }, [data, dispatch]);

  if (loading) return <p>Loading header...</p>;
  if (error) return <p>Error loading header</p>;

  return (
    <>
      <Header />
      <main className="pt-[96px] md:pt-[64px] p-4">
        Page Content
      </main>
    </>
  );
}

export default App;
