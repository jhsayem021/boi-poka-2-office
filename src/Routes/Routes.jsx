import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../boipokaPages/Root/Root';
import ErrorPage from '../boipokaPages/ErrorPage/ErrorPage';
import Home from '../boipokaPages/Home/Home';
import BookDetails from '../boipokaPages/BookDetails/BookDetails';
import AboutPage from '../boipokaPages/AboutPage/AboutPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch('../../../public/booksData.json')
      },
      {
        path: '/about',
        Component: AboutPage
      },
      {
        path: 'bookDetails/:id',
        Component: BookDetails,
        loader: () => fetch('../../../public/booksData.json')
      }
    ],
    
    errorElement: <ErrorPage />

  }
])