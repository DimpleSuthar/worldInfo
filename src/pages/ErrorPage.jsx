import { NavLink } from "react-router-dom";

export default function ErrorPage(){


    return(
        <>
        <h1>Error Occured!</h1>
     <h2>The Page you wanted to search here is not found</h2>
     <NavLink to='/' ><button>Go to Home</button></NavLink>
        </>
    )
}