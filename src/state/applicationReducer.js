
export const initialState = {
    applications: [],
}
// export const initialState = {
//     applications: [],
//     loading: false,
//     error: false
// }

// This reducer mainly manages the many state variations of the applications object/collection
export function applicationReducer(state, action){
    
    switch(action.type){
        case "fetch" :{
            return {...state, 
                applications: action.applications 
            }
        }
        case "applicationDeleted":{
            const appsU = state.applications.filter((app) => String(app.id) !== String(action.id))
            console.log("Item deleted!")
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
            return {
                ...state,
                applications,
            };
        }
        default:
        throw new Error(`Unknown action: ${action.type}`);
    }
}