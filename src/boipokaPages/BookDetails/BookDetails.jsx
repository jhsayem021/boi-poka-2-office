import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {
    const { id } = useParams();
    const bookid = parseInt(id);
    const books = useLoaderData();
    const book = books.find(book => book.bookId === bookid);
    console.log("book amount:", books.length);
    console.log(id);
    console.log(book);
    const { bookName, author, price, image, totalPages, category, publisher, rating, review, tags, yearOfPublishing } = book;
    return (
        // <div className='flex justify-center my-5'>
        //     <div className="card lg:card-side bg-base-100 shadow-sm">
        //         <figure >
        //             <img
        //                 src={image}
        //                 className='w-96'
        //                 alt="Book Image" />
        //         </figure>
        //         <div className="m-6 items-start w-1/2">
        //             <h2 className="card-title mt-4"> <i class="fa-solid fa-book"></i> {bookName}</h2>
        //             <p>{author}</p>
        //             <p className='mt-4' > <i class="fa-solid fa-user"></i> {publisher}</p>
        //             <p className='mt-4' > <i class="fa-solid fa-ranking-star"></i> {rating} ratings</p>
        //             <p className='mt-4' > <i class="fa-solid fa-comment-dots"></i> {review}</p>
        //             <ul className='mt-4' >
        //                 {tags.map((tag, index) => (
        //                     <li key={index} className='badge badge-secondary me-4' >{tag}</li>
        //                 ))}
        //             </ul>
        //             <div className="card-actions justify-start mt-4">
        //                 <p className=""> <i class="fa-solid fa-book-open"></i> {totalPages} pages</p>
        //             </div>
        //         </div>
        //     </div>
        // </div>
        <div>
            <div className='lg:flex '>
                <div className='w-1/2 p-10 mx-10 my-8 bg-gray-300 rounded-3xl'>
                    <img className='w-96 mx-auto items-center' src={image} alt={bookName} />
                </div>
                <div className='w-1/2 py-10'>
                    <h2 className="mt-4 lg:text-4xl text-xl font-semibold">{bookName}</h2>
                    <p className='mt-4 italic'>By: {author}</p>
                    <div className="divider"></div>
                    <p className=''>{category}</p>
                    <div className="divider"></div>
                    <p className='mt-4'><strong>Review: </strong>{review}</p>
                    <div className='flex mt-4 '>
                        <p className='me-4'><strong>Tags: </strong> </p> <span className='' >
                            {tags.map((tag, index) => (
                                <span key={index} className='badge bg-[#F4FCF3] me-4 text-[#4ACA36]' >#{tag}</span>
                            ))}
                        </span>
                    </div>
                    <div className="divider"></div>
                    <div className='flex mt-2'>
                        <h1 className='w-1/3 text-[#5A5A5A] ' >Number of Pages:</h1>
                        <strong className='w-1/3 text-left' >{totalPages}</strong>
                    </div>
                    <div className='flex mt-2'>
                        <h1 className='w-1/3 text-[#5A5A5A] ' >Publisher:</h1>
                        <strong className='w-1/3 text-left' >{publisher}</strong>
                    </div>
                    <div className='flex mt-2'>
                        <h1 className='w-1/3 text-[#5A5A5A] ' >Year of Publishing</h1>
                        <strong className='w-1/3 text-left' >{yearOfPublishing}</strong>
                    </div>
                    <div className='flex mt-2'>
                        <h1 className='w-1/3 text-[#5A5A5A] ' >Rating:</h1>
                        <strong className='w-1/3 text-left' >{rating}</strong>
                    </div>
                    <div className='flex justify-items-start mt-6'>
                        <button className="btn btn-outline">Read</button>
                        <button className="btn btn-accent ms-6">Whitelist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;