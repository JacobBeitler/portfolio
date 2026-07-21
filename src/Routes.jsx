import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Global, css } from '@emotion/react';

import Home from './pages/Home';
import About from './pages/AboutMe';

export default function App() {
    return (
        <BrowserRouter>
            <Global  
                styles={css`
                    body {
                        background-color: black;
                        font-family: "Poppins", sans-serif;
                        font-weight: 400;
                        color: white;
                        margin: 0px;
                        padding: 0px;
                        max-width: 100%;
                        overflow-x: hidden;
                    }
                `}
            />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/AboutMe" element={<About />} />
            </Routes>
        </BrowserRouter>
    );
}