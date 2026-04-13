import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
        <Toaster
            position="top-right"
            toastOptions={{
                duration: 4000,
                style: {
                    background: '#1A1A2E',
                    color: '#E2E8F0',
                    border: '1px solid rgba(42, 42, 74, 0.5)',
                },
                success: { iconTheme: { primary: '#00C9A7', secondary: '#0D0D0D' } },
                error: { iconTheme: { primary: '#EF4444', secondary: '#0D0D0D' } },
            }}
        />
    </React.StrictMode>
);
