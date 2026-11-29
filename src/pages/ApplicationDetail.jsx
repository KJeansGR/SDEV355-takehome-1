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

    console.count("ApplicationDetail render");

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
        <>
        <h1>Application Detail</h1>
        <div className="job-card" >
            <div>
                <div>
                    <h2>{targetApp.role}</h2>
                    <h3>{targetApp.company}</h3>
                </div>

                <br/>
                <div className="">
                    {`Applied ${targetApp.appliedOn}`}
                </div>
                {targetApp.source &&
                <div className="">
                    Source {targetApp.source}
                </div>
                }

                {targetApp.url &&
                    <div className="">
                        Posting <a target="_blank" href={targetApp.url}>{targetApp.url}</a>
                    </div>
                }

                {targetApp.notes &&
                    <div className="">
                    Notes  {targetApp.notes}
                    </div>
                }

                <div style={{ display:"flex", gap:".5rem"}}>
                    
                    <Link to={`/applications/${targetApp.id}/edit`}>
                        <button className="btn-primary btn">Edit</button>
                    </Link>
                    <button className="btn btn-danger" onClick={handleDelete}>Delete</button>

                </div>
            </div>

            <div style={{ display:"flex", flexDirection:"column", alignItems:"center"}}>
                <div><Badge status ={targetApp.status} /></div>
                <Link className="" to={"/"}><button className='btn btn-primary'>back to HomePage</button></Link>
            </div>

        </div>

        </>
	);
}
