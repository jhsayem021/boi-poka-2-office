import React from 'react';
import bookImage from '../../assets/books.jpg';  
const Banner = () => {
    return (
        <div className="hero bg-base-200 py-8 my-6 rounded-2xl">
  <div className="hero-content flex-col lg:flex-row-reverse lg:mx-12">
    <img
      src={bookImage}
      className="max-w-lg rounded-lg shadow-2xl"
    />
    <div >
      <h1 className="text-5xl font-bold">Books to freshen up your bookshelf</h1>
      <button className="btn bg-[#23BE0A] mt-8 text-white font-semibold text-[20px] p-6 rounded-lg">View The List</button>
    </div>
  </div>
</div>
    );
};

export default Banner;