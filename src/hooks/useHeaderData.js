// useHeaderData.js
// Custom hook responsible ONLY for fetching header data

import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function useHeaderData() {
  const [data, setData] = useState(null);     // store response
  const [loading, setLoading] = useState(true); // loading state
  const [error, setError] = useState(null);     // error state

  useEffect(() => {
    axiosClient
      .get("/src/server-json/header.json") // fetch JSON
      .then((response) => {
        setData(response.data);  // success
        setLoading(false);
      })
      .catch((err) => {
        setError(err);           // failure
        setLoading(false);
      });
  }, []);

  return { data, loading, error };
}
