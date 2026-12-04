import SummaryBar from '../src/components/SummaryBar';
import FilterBar from '../src/components/FilterBar';
import JobList from '../src/components/List';
import { Link } from 'react-router-dom';
import { useApplications } from '../src/ApplicationContext';
import useFilterParams from '../hooks/useFilterParams';
import useFilteredApplications from '../hooks/useFilteredApps';


export default function ApplicationsPage() {
	const { applications, loading, error } = useApplications();
	const { status, query, setStatus, setQuery } = useFilterParams();
	const visible = useFilteredApplications(applications, { status, query });

	if (loading) return <p className="loading">Loading applications…</p>;
	if (error) return <p className="error">{error}</p>;	
    
    return (
		<>
			<SummaryBar applications={applications} />

				<div className="page-head">
					<h2>Applications</h2>
					<Link className="btn btn-primary" to="/applications/new">
						Add application
					</Link>
				</div>

			<FilterBar
				status={status}
				query={query}
				onStatusChange={setStatus}
				onQueryChange={setQuery}
			/>

			<JobList applications={visible} emptyMessage="No applications match these filters." />
		</>
	);
}