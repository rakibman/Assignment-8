import React from 'react';
import err404 from '../assets/error-404.png'
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className='max-w-[1200px] mx-auto p-4 '>
            <div className='w-[400px] mx-auto'>
                <img className='max-w-[300px] mx-auto' src={err404} alt="" />
            </div>
            <div className='text-center'>
                <h1 className='text-4xl font-bold'>Oops, page not found!</h1>
                <p className='text-gray-500'>The page you are looking for is not available.</p>
                <div className='my-4'>
                    <Link to={'/'} className="btn bg-linear-to-r from-[#632ee3] to-[#9f62f2] text-white">Go Back!</Link>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;