import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/globals.css';
import 'leaflet/dist/leaflet.css';

import { AlertProvider } from './context/AlertContext';
import { ProjectProvider } from './context/ProjectContext';
import { SubscriberProvider } from './context/SubscriberContext';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <AlertProvider>
            <ProjectProvider>
                <SubscriberProvider>
                    <App />
                </SubscriberProvider>
            </ProjectProvider>
        </AlertProvider>
    </React.StrictMode>
);
