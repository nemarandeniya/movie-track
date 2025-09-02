import React from 'react'
import { TextField, Button, Box, Typography, MenuItem } from "@mui/material"
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Movie = () => {
    const genres = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Romance"]
    const [movie, setMovie] = useState({
        movieName: "",
        genre: "",
        year: "",
        description: "",
        poster: null
    })
    const navigate = useNavigate()

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "poster") {
            const file = files[0]
            if (file) {
                setMovie({
                    ...movie,
                    poster: file
                })
            }
        } else {
            setMovie({ ...movie, [name]: value })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!movie.movieName.trim()) {
            alert("Please fill Movie Name")
            return
        }

        const movieOb = new FormData()
        movieOb.append("movieName", movie.movieName);
        movieOb.append("genre", movie.genre);
        movieOb.append("year", movie.year);
        movieOb.append("description", movie.description);
        movieOb.append("poster", movie.poster);
        // Object.keys(movie).forEach((key) => {
        //     movieOb.append(key, movie[key])
        // })

        try {
            const response = await axios.post('http://localhost:3000/movies/add', movieOb)
            console.log(response);

            if (response.data.success) {
                alert("add successfully")
                setMovie({
                    movieName: "",
                    genre: "",
                    year: "",
                    description: "",
                    poster: null
                })
                navigate("/")
            }
        } catch (error) {
            alert(error.response.data.error)
            console.log(error);
        }
    }
    return (
        <Box sx={{ maxWidth: 500, mx: "auto", mt: 4, backgroundColor: "#DDF4E7", borderRadius: 3 }}>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 8, mx: 4, p: 2 }}>
                <Typography variant="h5" mb={2} align='center' mt={4} sx={{
                    fontFamily: "'Raleway', cursive",
                }}>Add Movie
                </Typography>

                <TextField
                    fullWidth
                    required
                    id="outlined-required"
                    label="Movie Name"
                    margin="normal"
                    name='movieName'
                    placeholder="Enter Name"
                    onChange={handleChange}
                    sx={{ flex: 1 }}
                />
                <Box sx={{ display: "flex", gap: 2 }}>
                    <TextField
                        select
                        required
                        id="outlined-required"
                        label="Genre"
                        name="genre"
                        onChange={handleChange}
                        margin="normal"
                        sx={{ flex: 1 }}
                    >{genres.map((genre) => (
                        <MenuItem key={genre} value={genre}>
                            {genre}
                        </MenuItem>
                    ))}
                    </TextField>
                    <TextField
                        label="Year"
                        name="year"
                        type="number"
                        onChange={handleChange}
                        margin="normal"
                    // slotProps={{        //date eke label eka box eke udama thiyaganna
                    //     inputLabel: { shrink: true }
                    // }}
                    />
                </Box>
                <TextField
                    fullWidth
                    label="Description"
                    name="description"
                    onChange={handleChange}
                    multiline
                    rows={3}
                    margin="normal"
                />
                <Button
                    variant="contained"
                    component="label"
                    fullWidth
                    sx={{ mt: 2, backgroundColor: "#67C090", color: "#5D688A" }}
                >
                    Upload Poster
                    <input type="file" name='poster' hidden onChange={handleChange} />
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2, backgroundColor: "#FCF8DD", color: "#5D688A", border: 'black' }}
                >
                    Add Movie
                </Button>
            </Box>
        </Box>
    )
}

export default Movie