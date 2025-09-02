import React, { useEffect, useState } from 'react'
import { Box, Typography, Card, CardContent, CardMedia, IconButton, Button } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { Link } from 'react-router-dom';
import axios from 'axios'

const MovieList = () => {
    const [movies, setMovies] = useState([])

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const res = await axios.get("http://localhost:3000/movies")
                setMovies(res.data.movies)
            } catch (error) {
                console.error(error);
            }
        }
        fetchMovies()
    }, [])

    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(`http://localhost:3000/movies/${id}`)
            if (response.data.success) {
                alert("Movie Deleted Successfully")
                setMovies(movies.filter((m) => m._id !== id))
            }
        } catch (error) {
            console.log(error);

            alert("Failed to delete movie")
        }
    }

    return (
        <Box sx={{ maxWidth: "100%", maxHeight: "100vh", mx: "auto", mt: 4, backgroundColor: "#dfe1e0ff", borderRadius: 3, overflowY: "auto" }}>
            <Typography variant="h5" mb={2} align='center' mt={4} sx={{
                fontFamily: "'Raleway', cursive",
            }}>Movie Profile
            </Typography>
            <Button
                component={Link}
                to="/add"
                sx={{ bgcolor: "#67C090", color: "white", ml: 3 }}
                startIcon={<AddIcon />}>
                Add Movie
            </Button>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, p: 2 }}>

                {movies.map((movie) => (
                    <Card key={movie._id} sx={{ width: 250, backgroundColor: "#DDF4E7", borderRadius: 3 }}>
                        <CardMedia
                            component="img"
                            height="200"
                            sx={{ objectFit: "contain", mt: 2 }}
                            image={`http://localhost:3000/uploads/${movie.poster}`}
                            alt={movie.title}
                        />
                        <CardContent>
                            <Typography varient="h6" align='center' sx={{ fontFamily: "'Raleway', cursive", }}>{movie.title + " " + movie.year}</Typography>
                            <Typography variant="body2" align='center' sx={{ mb: 2 }}>{movie.genre}</Typography>
                            <Typography variant="body2">{movie.description}</Typography>
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: '1', color: 'green' }}>
                                <IconButton sx={{ color: '#ec1354' }} onClick={() => handleDelete(movie._id)}><DeleteIcon /></IconButton>
                                <IconButton
                                    component={Link}
                                    to={`/edit/${movie._id}`}
                                    sx={{ color: '#63E6BE' }}
                                ><EditIcon /></IconButton>
                            </Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Box>
    )
}

export default MovieList