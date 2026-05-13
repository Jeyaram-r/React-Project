import { useState } from "react";
import { CommonGrid2, CustomDiv } from "../../components/StyledComponent";
import { Typography } from "@mui/material";

export default function Home(){
    const [count, setCount] = useState(0)

    return(
        <CustomDiv>
            <CommonGrid2>
                <section id="center">
        
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
        <button
        type="button"
          onClick={()=>setCount(0)}
        >
          Reset
        </button>
      </section>
      <div className="ticks"></div>
      <div className="ticks"></div>
      <section id="spacer"></section>
            </CommonGrid2>


        <CommonGrid2>
          <Typography>
              
          </Typography>
        </CommonGrid2>
        </CustomDiv>
        
    )
}