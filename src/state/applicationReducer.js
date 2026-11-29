
export const initialState = {
    applications: [],
}

// This reducer mainly manages the many state variations of the applications object/collection
export function applicationReducer(state, action){
    
    switch(action.type){
        case "fetch" :{
            return {...state, 
                applications: action.applications 
            }
        }
        case "applicationAdded":{
            const appsAdd = [...state.applications, action.formData]
            console.log("Application added!", action.formData)
            return {
                ...state,
                applications: appsAdd
            }
        }
        case "applicationDeleted":{
            const appsU = state.applications.filter((app) => String(app.id) !== String(action.id))
            console.log("Application deleted!")

            //verify tyhat a valid application was deleted and the dispatch didnt silently fail
            if (appsU.length === state.applications.length) {
                return state;
            }
            return {
                ...state,
                applications: appsU
            }
        }
        case "applicationEdited":{
            const applications = state.applications.map((app) =>
                String(app.id) === String(action.id)
                    ? { ...app, ...action.formData }
                    : app
            );
            console.log("Application updated!")
            return {
                ...state,
                applications,
            };
        }
        default:
        throw new Error(`Unknown action: ${action.type}`);
    }
}