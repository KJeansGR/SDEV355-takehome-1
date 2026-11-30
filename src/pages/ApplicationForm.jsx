import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams,useLocation } from "react-router-dom";
import { useAppContext } from "../context/ApplicationProvider";

const defaultApplication = {
	id:"",
    company: "",
	role: "",
	status: "",
	appliedOn: "",
	source: "",
	url: "",
    notes: ""
};

export default function ApplicationForm() {
    const params = useParams(); // grabs all exprected path params in the url and puts them into an object. Does not grab any query params
    const location = useLocation();

	const { register, handleSubmit, formState:{errors, isDirty}, reset } = useForm({ defaultValues: defaultApplication });
    const {dispatch, applications} = useAppContext();

    const isEdit = params.id != null; //if params.id isnt null that means this is an edit application not new
    const id = isEdit ? params.id : null;

	function onSubmit(formData){
        if(isEdit){
            dispatch({type:"applicationEdited", formData: formData, id: id});
        }
        else{
            const formDataU = {...formData, id: crypto.randomUUID()}
            dispatch({type:"applicationAdded", formData: formDataU});
        }
        console.log("Application submitted succesfully");
        reset(defaultApplication);
	};

    //resets the form when the programs URL/location changes, maybe jank
    useEffect(() => {
        if(isEdit){
            //set form values for the application value     
            const applicationToEdit = applications.find((app)=> app.id === id);  
            reset(applicationToEdit);
        }
        else{
            reset(defaultApplication);
        }
    }, [location]);

	return (
        <div className="container">
        
            <Link className="back-link " to={"/"}> {"<- cancel"} </Link>
            
            <div className=" panel">
            
                <h1>{isEdit ? `Edit Application` : `Add New Application`}</h1>
                
                <form className="form-row" onSubmit={handleSubmit(onSubmit)}>

                    <div className={` field ${errors.company ? "invalid" : ""}`}>
                        <label className="form-label" htmlFor="company"> Company </label>
                        <input 
                            id="company" 
                            {...register("company", {required: true})}
                        />
                        {errors.company && <span className="message">company required</span>}
                    </div>
                    
                    <div className={` field ${errors.role ? "invalid" : ""}`}>
                        <label className="form-label" htmlFor="role"> Role </label>
                        <input 
                            id="role" 
                            {...register("role", {required: true})} 
                        />
                        {errors.role && <span className="message">role required</span>}
                    </div>

                    <div className="field">

                        <label className="form-label" htmlFor="status"> Status </label>
                        <select className="form-label" name="status" id="status" {...register("status")}>
                            <option value="applied">applied</option>
                            <option value="rejected">rejected</option>
                            <option value="offer">offer</option>
                            <option value="interview">interview</option>
                        </select>
                    </div>

                    <div className="field">
                        <label className="form-label" htmlFor="appliedOn"> Applied On </label>
                        <input id="appliedOn" type="date" {...register("appliedOn")} />
                    </div>

                    <div className="field">
                        <label className="form-label" htmlFor="source"> Source </label>
                        <input id="source" {...register("source")} />
                    </div>
                    
                    <div className="field">
                        <label className="form-label" htmlFor="url"> Posting URL </label>
                        <input id="url" 
                            type="url" 
                            {...register("url",{ required:"URL must start with http:// or https://"})} 
                        />
                        {errors.url && <span className="message">{errors.url.message}</span>}

                    </div>

                    <div className="field tArea">
                        <label className="form-label" htmlFor="notes"> Additional information </label>
                        <textarea id="notes" rows={4} {...register("notes")} />
                    </div>

                    <div className="" style={{display: "flex", gap: ".5rem"}}>
                        <button className="btn-primary btn" type="submit" disabled={!isDirty}>
                            { isEdit ? `Update Application`:
                                        `Add Application`
                            }
                        </button>
                        <Link className="btn " to={`/`} > cancel </Link>
                    </div>
                </form>
            </div>
        </div>
	);
}
