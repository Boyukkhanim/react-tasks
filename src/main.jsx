import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './assets/css/bootstrap.min.css';
import './assets/css/style.css';
import { LangProvider } from './context/LangContext';

import AppRouter from './AppRouter';
import { ProductProvider } from './context/ProductContext';
import { ProductDetailsProvider } from './context/ProductDetailsContext ';
import { CategoryProvider } from './context/CategoryContext';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <ProductProvider>
        <ProductDetailsProvider>
          <CategoryProvider>
            <AppRouter />
          </CategoryProvider>
        </ProductDetailsProvider>
      </ProductProvider>
    </LangProvider>
  </StrictMode>
);
