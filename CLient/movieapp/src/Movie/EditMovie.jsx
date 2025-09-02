import React from 'react'
import { TextField, Button, Box, Typography, MenuItem } from "@mui/material"
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'


const EditMovie = () => {
    const { id } = useParams()
    const genres = ["Action", "Comedy", "Drama", "Horror", "Sci-Fi", "Romance"]
    const [movie, setMovie] = useState({
        movieName: "",
        genre: "",
        year: "",
        description: "",
        poster: null
    })
    const navigate = useNavigate()

    useEffect(() => {
        const getMovies = async () => {
            try {
                console.log("Movie ID being requested:", id);
                const response = await axios.get(`http://localhost:3000/movies/${id}`)
                if (response.data.success) {
                    console.log(response.data);

                    setMovie(response.data.movie)
                    navigate()
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error)
                }
            }
        }
        getMovies()
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setMovie({ ...movie, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.put(`http://localhost:3000/movies/${id}`, movie)
            if (response.data.success) {
                console.log(response.data);

                setMovie(response.data.movie)
                navigate('/')
            }
        } catch (error) {
            if (error.response && !error.response.data.success) {
                alert(error)
            }
        }
    }

    return (
        <Box sx={{ maxWidth: 500, mx: "auto", mt: 4, backgroundColor: "#DDF4E7", borderRadius: 3 }}>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 8, mx: 4, p: 2 }}>
                <Typography variant="h5" mb={2} align='center' mt={4} sx={{
                    fontFamily: "'Raleway', cursive",
                }}>Edit Movie
                </Typography>

                <TextField
                    fullWidth
                    required
                    id="outlined-required"
                    label="Movie Name"
                    value={movie.movieName}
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
                        value={movie.genre}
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
                        value={movie.year}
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
                    value={movie.description}
                    rows={3}
                    margin="normal"
                />
                {/* <Button
                    variant="contained"
                    component="label"
                    value={movie.poster}
                    fullWidth
                    sx={{ mt: 2, backgroundColor: "#67C090", color: "#5D688A" }}
                >
                    Upload Poster
                    <input type="file" name='poster' hidden
                        onChange={handleChange}
                    />
                </Button> */}
                <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2, backgroundColor: "#FCF8DD", color: "#5D688A", border: 'black' }}
                >
                    Edit Movie
                </Button>
            </Box>
        </Box>
    )
}

export default EditMovie