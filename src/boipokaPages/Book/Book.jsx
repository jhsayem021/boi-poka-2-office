import React from 'react';
import { Link } from 'react-router';

const Book = ({ book }) => {
    console.log(book);
    const { author, bookName, bookId, category, image } = book;
    return (
        <Link to={`bookDetails/${bookId}`}>
        <div className='hover-3d cursor-pointer m-5'>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src={image}
                        className='w-50 h-75'
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {
                            bookName.length > 30 ? bookName.slice(0, 30) + '...' : bookName
                        }
                        <div className="badge badge-secondary">{category}</div>
                    </h2>
                    <p>{author}</p>
                </div>
            </div>
        </div>
        </Link>
    );
};

export default Book;