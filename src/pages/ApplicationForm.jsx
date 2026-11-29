import { useEffect,useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { useAppContext } from "../context/ApplicationProvider";

const initialApplication = {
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
    const params = useParams();
    const[formErrors, setFormErrors] = useState({company: false, role: true, dateFormat: true});
	const { register, handleSubmit, reset } = useForm({ defaultValues: initialApplication });
    const {dispatch,applications} = useAppContext();

	function onSubmit(formData){

        //const validateCompany = formData.company !== "";
        // const validateRole = formData.role !== "";
        // const validateDateFormat = formData?.appliedOn.year < new Date().getFullYear();
        
        const isEdit = params.id != null;
        const id = params.id;
        //setFormErrors({company: validateCompany, role: validateRole, dateFormat: validateDateFormat});
        

        if(formErrors.company){
            if(isEdit){
                dispatch({type: "applicationEdited", id, formData});
            }
            else{
                formData.id = crypto.randomUUID();
                dispatch({type: "applicationAdded", formData});
            }
            console.log("Application submitted:", formData);
            reset();
        }
        else
        console.log("Application could not be submitted");
	};
    function handleError(error){
        console.log("error" + error)
    }
    useEffect(()=>{
        if(params.id){
            //set form values for the application value       
            console.log(params.id);
        }
    }, []);
	return (
        <div className="container">
        
        <Link className="back-link " to={"/"}> {"<- cancel"} </Link>
            <div className=" panel">
                <h1>Application Form</h1>

                <form className="form-row" onSubmit={handleSubmit(onSubmit)} onError={handleError}>

                    <div className={` field ${!formErrors.company ? "invalid" : ""}`}>
                        <label className="form-label" htmlFor="company"> Company </label>
                        <input 
                            id="company" 
                            {...register("company", {
                                onChange: (e) => {
                                    const value = e.target.value;

                                    setFormErrors((prevErrors) => ({
                                        ...prevErrors,
                                        company: value.trim().length !== 0,
                                    }));
                                }
                            })}
                        />
                        {!formErrors.company && <span className="message">company required</span>}
                    </div>

                    
                    <div className="field">
                        <label className="form-label" htmlFor="role"> Role </label>
                        <input id="role" {...register("role", {required: true})} />
                    </div>

                    <div className="field">
                        <label className="form-label" htmlFor="status"> Status </label>
                        <input id="status" {...register("status")} />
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
                        <input id="url" type="url" {...register("url")} />
                    </div>


                    <div className="field tArea">
                        <label className="form-label" htmlFor="notes"> Additional information </label>
                        <textarea id="notes" rows={4} {...register("notes")} />
                    </div>

                    <div className="" style={{display: "flex", gap: ".5rem"}}>
                        <button className="btn-primary btn" type="submit" > Submit application </button>
                        <button className="btn" type="submit" > cancel </button>
                    </div>

                </form>
            </div>
        </div>
	);
}
