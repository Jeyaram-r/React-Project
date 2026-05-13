import { Typography } from "@mui/material";
import { CommonGrid2, CustomDiv } from "./StyledComponent";
import heroImg from "../assets/hero.png";
import {  useNavigate } from "react-router-dom";
export default function PageNotFound() {
    const Navigate = useNavigate();
    return (
        <CustomDiv
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100vh"
        >
            <CommonGrid2>
                <CommonGrid2
                    height="200px"
                    width="200px"
                >
                    <img src={heroImg} alt="Page Not Found" />
                </CommonGrid2>
                <Typography>
                    Page Not Found
                </Typography>
                <Typography>
                    The page you are looking for does not exist.
                </Typography>
                <Typography>
                    Please try again later.
                </Typography>
                <Typography>
                    <button
                        onClick={() => {
                            Navigate("/");
                        }}
                    >
                        Go to Home
                    </button>
                </Typography>

            </CommonGrid2>
        </CustomDiv>
    );
}