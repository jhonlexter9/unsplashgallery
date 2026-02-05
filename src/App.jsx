import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./App.css";

import TopBar from "./components/TopBar";
import HeaderCards from "./components/HeaderCards";
import SearchContainer from "./components/SearchContainer";
import ImageGrid from "./components/imageGrid";
import Pagination from "./components/Pagination";
import Collections from "./components/Collections";


const API_URL = "https://api.unsplash.com/search/photos";
const IMAGES_PER_PAGE = 24;

export default function App() {
  const [query, setQuery] = useState("Unsplash");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
    fetchImages();
  }, []);

  useEffect(() => {
    fetchImages();
  }, [page]);

  const fetchImages = async () => {
    setLoading(true);

    try {
      const { data } = await axios.get(API_URL, {
        params: { query, page, per_page: IMAGES_PER_PAGE },
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_ACCESS_KEY}`,
        },
      });

      setImages(data.results || []);
    } catch {
      setImages([]);
    }

    setLoading(false);
  };

  const handleSearch = () => {
    setPage(1);
    fetchImages();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-8 py-12">
      <div className="max-w-6xl mx-auto space-y-8">

        <TopBar />

        <HeaderCards />

        <SearchContainer
          query={query}
          setQuery={setQuery}
          handleSearch={handleSearch}
          inputRef={inputRef}
        />

        {loading ? (
  <p>Loading...</p>
) : (
  images.length > 0 && (
    <>
      <ImageGrid images={images} />

      <Collections
        onSelect={(selectedQuery) => {
          setQuery(selectedQuery);
          setPage(1);
          fetchImages();
        }}
      />
    </>
  )
)}

<Pagination page={page} setPage={setPage} />

      </div>
    </div>
  );
}
