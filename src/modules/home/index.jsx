import { useEffect, useState } from "react";
import { CommonGrid2, CustomDiv } from "../../components/StyledComponent";
import { Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../../redux/axios/Axios";

export default function Home(){
    
    const[count,setcount]=useState(0);
    const [user, setUser] = useState(null);

 
    const navigate = useNavigate();
    const fetchProfile = async () => {

    try {

      const response = await getProfile();

      console.log(response.data);

      setUser(response.data.user);

    } catch (error) {

      console.log(error);

    }
  };
  useEffect(() => {

    fetchProfile();

  }, []);
    const handleLogout = () => {

      localStorage.removeItem("token");
    
      navigate("/");
      console.log("Log")
    
    };
    return(
        <CustomDiv className="flex justify-center items-center  h-screen">
          <CommonGrid2 className="grid grid-rows-2 gap-10">
          <CommonGrid2 className="grid grid-cols-2 gap-4 pt-10"  >
            <CommonGrid2   className="bg-green-300 mt-2" >
                Welcome to Home page
            </CommonGrid2>
            <CommonGrid2 className="bg-green-300 mt-2">
                Welcome to Home page
            </CommonGrid2>
          </CommonGrid2>
          <CommonGrid2 className="grid grid-row-2 gap-10">
            <CommonGrid2> Counter is : {count}</CommonGrid2>
            
          
            <CommonGrid2 className="flex justify-center items-center gap-4">
            <button className="bg-blue-200 p-2 cursor-pointer" onClick={() => setcount(count+1)}>
              Add
            </button>
            <button className="bg-red-200 p-2 cursor-pointer" onClick={() =>setcount(0)}>
              Reset
            </button>
              <button className="bg-red-200 p-2 cursor-pointer"  onClick={handleLogout}>
                Log out
              </button>
            </CommonGrid2>
          </CommonGrid2>
          
          </CommonGrid2>

        
        </CustomDiv>
        
    )
}