import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ApplicationsProvider } from './ApplicationContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<ApplicationsProvider>
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</ApplicationsProvider>
	</StrictMode>
);
