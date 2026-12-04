import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApplications } from '../src/ApplicationContext';
import { STATUSES, STATUS_LABELS } from '../src/statuses';

function createEmptyValues() {
    const today = new Date();
    const appliedOn = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    )
        .toISOString()
        .slice(0, 10);

    return {
        company: '',
        role: '',
        status: 'applied',
        appliedOn,
        source: '',
        url: '',
        notes: ''
    };
}

function isValidPostingUrl(value) {
    if (!value.trim()) return true;

    try {
        const url = new URL(value.trim());
        return (
            (url.protocol === 'http:' || url.protocol === 'https:') ||
            'Enter a valid http or https URL.'
        );
    } catch {
        return 'Enter a valid URL.';
    }
}

export default function ApplicationFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const {
        applications,
        loading,
        error,
        addApplication,
        updateApplication
    } = useApplications();

    const isEditing = Boolean(id);
    const existing = applications.find((application) => application.id === id);

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        defaultValues: createEmptyValues(),
        mode: 'onSubmit',
        reValidateMode: 'onChange'
    });

    useEffect(() => {
        if (!isEditing) {
            reset(createEmptyValues());
        } else if (existing) {
            reset({
                company: existing.company ?? '',
                role: existing.role ?? '',
                status: existing.status ?? 'applied',
                appliedOn: existing.appliedOn ?? '',
                source: existing.source ?? '',
                url: existing.url ?? '',
                notes: existing.notes ?? ''
            });
        }
    }, [isEditing, existing, reset]);

    if (loading) return <p className="loading">Loading applications…</p>;
    if (error) return <p className="error">{error}</p>;

    if (isEditing && !existing) {
        return (
            <div className="empty">
                <p>No application with that id.</p>
                <Link className="btn" to="/">Back to applications</Link>
            </div>
        );
    }

    function saveApplication(values) {
        const application = {
            ...values,
            id: existing?.id ?? `app-${crypto.randomUUID()}`,
            company: values.company.trim(),
            role: values.role.trim(),
            source: values.source.trim(),
            url: values.url.trim(),
            notes: values.notes.trim()
        };

        if (isEditing) {
            updateApplication(application);
        } else {
            addApplication(application);
        }

        navigate(`/applications/${application.id}`);
    }

    const cancelPath = isEditing ? `/applications/${id}` : '/';

    return (
        <>
            <div className="page-head">
                <Link className="back-link" to={cancelPath}>Cancel</Link>
                <h2>{isEditing ? 'Edit application' : 'Add application'}</h2>
            </div>

            <form
                className="panel"
                onSubmit={handleSubmit(saveApplication)}
                noValidate
            >
                <div className="form-row">
                    <Controller
                        name="company"
                        control={control}
                        rules={{
                            validate: (value) =>
                                value.trim().length > 0 || 'Company is required.'
                        }}
                        render={({ field }) => (
                            <div className={`field ${errors.company ? 'invalid' : ''}`}>
                                <label htmlFor="company">Company</label>
                                <input
                                    {...field}
                                    id="company"
                                    aria-invalid={Boolean(errors.company)}
                                />
                                {errors.company && (
                                    <p className="message">{errors.company.message}</p>
                                )}
                            </div>
                        )}
                    />

                    <Controller
                        name="role"
                        control={control}
                        rules={{
                            validate: (value) =>
                                value.trim().length > 0 || 'Role is required.'
                        }}
                        render={({ field }) => (
                            <div className={`field ${errors.role ? 'invalid' : ''}`}>
                                <label htmlFor="role">Role</label>
                                <input
                                    {...field}
                                    id="role"
                                    aria-invalid={Boolean(errors.role)}
                                />
                                {errors.role && (
                                    <p className="message">{errors.role.message}</p>
                                )}
                            </div>
                        )}
                    />

                    <Controller
                        name="status"
                        control={control}
                        render={({ field }) => (
                            <div className="field">
                                <label htmlFor="status">Status</label>
                                <select {...field} id="status">
                                    {STATUSES.map((status) => (
                                        <option key={status} value={status}>
                                            {STATUS_LABELS[status]}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    />

                    <Controller
                        name="appliedOn"
                        control={control}
                        rules={{ required: 'Applied date is required.' }}
                        render={({ field }) => (
                            <div className={`field ${errors.appliedOn ? 'invalid' : ''}`}>
                                <label htmlFor="appliedOn">Applied date</label>
                                <input
                                    {...field}
                                    id="appliedOn"
                                    type="date"
                                    aria-invalid={Boolean(errors.appliedOn)}
                                />
                                {errors.appliedOn && (
                                    <p className="message">{errors.appliedOn.message}</p>
                                )}
                            </div>
                        )}
                    />
                </div>

                <Controller
                    name="source"
                    control={control}
                    render={({ field }) => (
                        <div className="field">
                            <label htmlFor="source">Source</label>
                            <input {...field} id="source" />
                        </div>
                    )}
                />

                <Controller
                    name="url"
                    control={control}
                    rules={{ validate: isValidPostingUrl }}
                    render={({ field }) => (
                        <div className={`field ${errors.url ? 'invalid' : ''}`}>
                            <label htmlFor="url">Posting URL</label>
                            <input
                                {...field}
                                id="url"
                                type="url"
                                aria-invalid={Boolean(errors.url)}
                            />
                            {errors.url && (
                                <p className="message">{errors.url.message}</p>
                            )}
                        </div>
                    )}
                />

                <Controller
                    name="notes"
                    control={control}
                    render={({ field }) => (
                        <div className="field">
                            <label htmlFor="notes">Notes</label>
                            <textarea {...field} id="notes" rows="4" />
                        </div>
                    )}
                />

                <div className="actions">
                    <button className="btn btn-primary" type="submit">
                        {isEditing ? 'Save changes' : 'Add application'}
                    </button>
                    <Link className="btn" to={cancelPath}>Cancel</Link>
                </div>
            </form>
        </>
    );
}