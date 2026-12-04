import { createContext, useContext, useEffect, useReducer } from 'react';

const ApplicationsContext = createContext(null);

const initialState = {
    applications: [],
    loading: true,
    error: null
};

function applicationsReducer(state, action) {
    switch (action.type) {
        case 'loaded':
            return {
                applications: action.applications,
                loading: false,
                error: null
            };
        case 'loadFailed':
            return { ...state, loading: false, error: action.error };
        case 'added':
            return {
                ...state,
                applications: [...state.applications, action.application]
            };
        case 'updated':
            return {
                ...state,
                applications: state.applications.map((application) =>
                    application.id === action.application.id
                        ? action.application
                        : application
                )
            };
        case 'deleted':
            return {
                ...state,
                applications: state.applications.filter(
                    (application) => application.id !== action.id
                )
            };
        default:
            throw new Error(`Unknown applications action: ${action.type}`);
    }
}

export function ApplicationsProvider({ children }) {
    const [state, dispatch] = useReducer(applicationsReducer, initialState);

    useEffect(() => {
        const controller = new AbortController();

        async function loadApplications() {
            try {
                const response = await fetch('/applications.json', {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error(`Could not load applications (${response.status})`);
                }

                const applications = await response.json();

                if (!Array.isArray(applications)) {
                    throw new Error('Applications data must be a list.');
                }

                dispatch({ type: 'loaded', applications });
            } catch (error) {
                if (error.name === 'AbortError') return;

                dispatch({
                    type: 'loadFailed',
                    error: error instanceof Error ? error.message : 'Could not load applications.'
                });
            }
        }

        loadApplications();
        return () => controller.abort();
    }, []);

    const value = {
        ...state,
        addApplication: (application) =>
            dispatch({ type: 'added', application }),
        updateApplication: (application) =>
            dispatch({ type: 'updated', application }),
        deleteApplication: (id) => dispatch({ type: 'deleted', id })
    };

    return (
        <ApplicationsContext.Provider value={value}>
            {children}
        </ApplicationsContext.Provider>
    );
}

export function useApplications() {
    const context = useContext(ApplicationsContext);

    if (context === null) {
        throw new Error('useApplications must be used inside ApplicationsProvider.');
    }

    return context;
}