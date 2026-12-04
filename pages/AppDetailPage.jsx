import { Link, useParams } from 'react-router-dom';
import StatusBadge from '../src/components/StatusBadge';
import { formatDate } from '../src/statuses';
import { useApplications } from '../src/ApplicationContext';


export default function ApplicationDetailPage() {

	const { id } = useParams();
	const { applications, loading, error } = useApplications();

	if (loading) return <p className="loading">Loading…</p>;
	if (error) return <p className="error">{error}</p>;

	const application = applications.find((item) => item.id === id);

	if (!application) {
		return (
			<div className="empty">
				<p>No application with that id.</p>
				<Link className="btn" to="/">
					Back to applications
				</Link>
			</div>
		);
	}


	return (
		<>
			<div className="page-head">
				<Link className="back-link" to="/">
					← All applications
				</Link>
				<span className="spacer" />
				<Link className="btn" to={`/applications/${application.id}/edit`}>
					Edit
				</Link>
			</div>
			<article className="panel">
				<div className="page-head">
					<div>
						<h2>{application.role}</h2>
						<div className="company">{application.company}</div>
					</div>
					<span className="spacer" />
					<StatusBadge status={application.status} />
				</div>

				<dl className="detail-grid">
					<dt>Applied</dt>
					<dd>{formatDate(application.appliedOn)}</dd>

					<dt>Source</dt>
					<dd>{application.source || '—'}</dd>

					<dt>Posting</dt>
					<dd>
						{application.url ? (
							<a href={application.url} target="_blank" rel="noreferrer">
								{application.url}
							</a>
						) : (
							'—'
						)}
					</dd>

					<dt>Notes</dt>
					<dd>{application.notes || '—'}</dd>
				</dl>
			</article>
		</>
	);
}
