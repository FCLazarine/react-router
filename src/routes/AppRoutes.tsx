import {Routes, Route } from 'react-router';

import { Products } from '../pages/Products';

import { Home } from '../pages/Home';

import { Details } from '../pages/Details';

import { NotFound } from '../pages/NotFound';

import { Layout } from '../components/Layout';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
     <Route path="/" index element={<Home />} />
     <Route path="/products" element={<Products />} />
      </Route>
     <Route path="/details/:id" element={<Details />} />
     <Route path="*" element={<NotFound/>} />
    </Routes>
  )
}