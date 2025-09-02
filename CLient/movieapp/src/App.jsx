import Movie from "./Movie/movie"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import MovieList from "./Movie/MovieList"
import EditMovie from "./Movie/EditMovie"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MovieList />}></Route>
        <Route path="/add" element={<Movie />}></Route>
        <Route path="/edit/:id" element={<EditMovie />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
