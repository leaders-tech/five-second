/* This file provides the single public route for the timing game. */
import { Route, Routes } from "react-router-dom";
import { HomePage } from "../pages/HomePage";
export function App() { return <Routes><Route path="*" element={<HomePage />} /></Routes>; }
