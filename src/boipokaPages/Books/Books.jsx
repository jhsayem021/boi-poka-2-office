import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = () => {
    const [allbooks, setAllBooks] = useState([]);

    useEffect(() => {
        fetch('../../../public/booksData.json')
            .then(res => res.json())
            .then(data => {
                setAllBooks(data);

            })
    }, [])
    console.log(allbooks);

    return (
        <div>
            <Suspense fallback={<span className="loading loading-spinner text-warning"></span>}>
                {
                    allbooks.map(book => <Book key={book.bookId
                    } book={book}></Book>)
                }
            </Suspense>
        </div>
    );
};

export default Books;