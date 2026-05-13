import URL from "../../api/Api";
import { GET } from "../axios/Axios";
import { HOME } from "../Actions";

// export const CandidateViewCall = (job_id) => {
//     return async (dispatch) => {
//       try {
//         const response = await GET(`${URL}/resume/resumedata/${job_id}`, {});
//         dispatch({ type: CANDIDATE.candidateView, data: response.data });
  
//         return response.data;
//       } catch (error) {
//         throw catchError(error);
//       }
//     };
//   };
export const HomeViewCall = () =>{
    return async (dispatch) => {
        try {
            const response = await GET(`${URL}/posts`, {});
            dispatch({ type: HOME.homeView, data: response.data });
            return response.data;
        } catch (error) {
            throw "error",error;
       
        }
    }
}