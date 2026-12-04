import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ApplicationsPage from '/pages/AppPage';
import ApplicationDetailPage from '/pages/AppDetailPage';
import ApplicationFormPage from '/pages/ApplicationFormPage';
import NotFoundPage from '/pages/NotFoundPage';

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<Layout />}>
				<Route index element={<ApplicationsPage />} />
				<Route path="applications/:id" element={<ApplicationDetailPage />} />
				<Route path="*" element={<NotFoundPage />} />
				<Route path="applications/new" element={<ApplicationFormPage />} />
				<Route path="applications/:id/edit" element={<ApplicationFormPage />} />	
			</Route>
		</Routes>
	);
}