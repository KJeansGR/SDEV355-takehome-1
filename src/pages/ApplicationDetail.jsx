import { useParams } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import { Link } from 'react-router-dom';
import NotFound from './NotFound.jsx';
import { useAppContext } from '../context/ApplicationProvider.jsx';
import { useNavigate } from 'react-router-dom';

export default function ApplicationDetail() {
    const {applications, loading, error, dispatch} = useAppContext();
    const navigate =  useNavigate();
    const {id} = useParams();

    const targetApp = applications.find(a => a.id == id);

    // console.count("ApplicationDetail render");

    // Wait until applications have loaded
    if (loading) {
        return <div>Loading...</div>;
    }
    // Handle fetch errors
    if (error) {
        return <div>Error loading applications</div>;
    }
    // Handle bad IDs
    if (!targetApp) {
        return <NotFound />;
    }

    function handleDelete(){
        const isConfirmed = window.confirm("Are you sure you want to delete this Application?");
        
        if (isConfirmed) {
            //reducer call
            dispatch({ type: "applicationDeleted", id });
            navigate( "/");
        }
    };
	return (
    <main className="container">
            <h1>More Info</h1>

            <div className="panel">
                <div className="detail-header">
                    <div>
                        <h2>{targetApp.role}</h2>
                        <div className="detail-company">
                            {targetApp.company}
                        </div>
                    </div>

                    <Badge status={targetApp.status} />
                </div>

                <dl className="detail-grid">
                    <dt>Applied</dt>
                    <dd>{targetApp.appliedOn}</dd>

                    {targetApp.source && (
                        <>
                            <dt>Source</dt>
                            <dd>{targetApp.source}</dd>
                        </>
                    )}

                    {targetApp.url && (
                        <>
                            <dt>Posting</dt>
                            <dd>
                                <a href={targetApp.url} target="_blank" rel="noopener noreferrer" >
                                    {targetApp.url}
                                </a>
                            </dd>
                        </>
                    )}

                    {targetApp.notes && (
                        <>
                            <dt>Notes</dt>
                            <dd>{targetApp.notes}</dd>
                        </>
                    )}
                </dl>

                <div className="actions">
                    <Link className="btn btn-primary" to={`/applications/${targetApp.id}/edit`} >
                        Edit
                    </Link>

                    <button className="btn btn-danger" onClick={handleDelete} >
                        Delete
                    </button>
                </div>
            </div>
        </main>
	);
}

