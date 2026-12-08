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
                    background: '#0D1117',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '12px',
                },
                success: { iconTheme: { primary: '#00C2A8', secondary: '#0A0F0F' } },
                error: { iconTheme: { primary: '#EF4444', secondary: '#0A0F0F' } },
            }}
        />
    </React.StrictMode>
);
