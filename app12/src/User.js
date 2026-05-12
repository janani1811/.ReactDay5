import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

import {bookMovie,cancelMovie} from "./MovieSlice";

import {buyBook,returnBook} from "./BookSlice";

const User = () => {

    const movies = useSelector((state) => state.movies);
    const books = useSelector((state) => state.books);

    let [movieName, setMovieName] = useState("");
    let [bookName, setBookName] = useState("");

    let dispatch = useDispatch();

    return (
        <>

            <h1>USER</h1>

            <h2>MOVIES : {JSON.stringify(movies)}</h2>
            <h2>BOOKS : {JSON.stringify(books)}</h2>

            <br /><br />

            {/* MOVIES INPUT */}
            <h3>MOVIES</h3>

            <input
                type="text"
                placeholder="Enter Movie Name"
                onChange={(e) => setMovieName(e.target.value)}
            />

            <br />

            <button onClick={() => dispatch(bookMovie(movieName))}>
                BOOK MOVIE
            </button>

            <button onClick={() => dispatch(cancelMovie(movieName))}>
                CANCEL MOVIE
            </button>

            <br /><br />

            {/*  BOOKS INPUT */}
            <h3>BOOKS</h3>

            <input
                type="text"
                placeholder="Enter Book Name"
                onChange={(e) => setBookName(e.target.value)}
            />

            <br />

            <button onClick={() => dispatch(buyBook(bookName))}>
                BUY BOOK
            </button>

            <button onClick={() => dispatch(returnBook(bookName))}>
                RETURN BOOK
            </button>

        </>
    );
};

export default User;