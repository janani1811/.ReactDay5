import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

import { addMovie, removeMovie } from "./MovieSlice";
import { addBook, removeBook } from "./BookSlice";

const Admin = () => {

    const movies = useSelector((state) => state.movies);
    const books = useSelector((state) => state.books);

    let [movieName, setMovieName] = useState("");
    let [bookName, setBookName] = useState("");

    let dispatch = useDispatch();

    return (
        <>

            <h1>ADMIN</h1>

            <h2>MOVIES : {JSON.stringify(movies)}</h2>
            <h2>BOOKS : {JSON.stringify(books)}</h2>

            <br /><br />

            {/* 🎬 MOVIES */}
            <h3>MOVIES</h3>

            <input
                type="text"
                placeholder="Enter Movie Name"
                onChange={(e) => setMovieName(e.target.value)}
            />

            <br />

            <button onClick={() => dispatch(addMovie(movieName))}>
                ADD MOVIE
            </button>

            <button onClick={() => dispatch(removeMovie(movieName))}>
                REMOVE MOVIE
            </button>

            <br /><br />

            {/* 📚 BOOKS */}
            <h3>BOOKS</h3>

            <input
                type="text"
                placeholder="Enter Book Name"
                onChange={(e) => setBookName(e.target.value)}
            />

            <br />

            <button onClick={() => dispatch(addBook(bookName))}>
                ADD BOOK
            </button>

            <button onClick={() => dispatch(removeBook(bookName))}>
                REMOVE BOOK
            </button>

        </>
    );
};

export default Admin;