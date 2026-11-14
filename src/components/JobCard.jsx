import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { formatDate } from '../statuses';




export default function JobCard({ application }) {
	const { id, company, role, status, appliedOn, source, notes } = application;

	return (
		<li className="job-card">
			<div className="grow">
				<h3>
					<Link to={`/applications/${id}`}>{role}</Link>
				</h3>
				<div className="company">{company}</div>
				<div className="meta">
					Applied {formatDate(appliedOn)}
					{source ? ` · via ${source}` : ''}
				</div>
				{notes && <p className="note">{notes}</p>}
			</div>
			<StatusBadge status={status} />
		</li>
	);
}