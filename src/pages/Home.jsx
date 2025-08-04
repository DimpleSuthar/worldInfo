import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { About } from "./About";
export const Home=()=>{
    return(<>
        <main className="main">
            <div className="container grid grid-two-column">
            <div className="main-content">
                <h1>Explore the World. One Country at a Time.</h1>
                <p> Discover the history,culture and beauty of every nation. Sort, search and filter through  countries to find the details you need.</p>
                <button className="explore-btn">Start Exploring
                    <FaRegArrowAltCircleRight />
                </button>
            </div>
            <div className="main-image">
                <img className="world-img" src="/images/world.png" alt="travel-world-image" />
            </div>
            </div>
            
        </main>
        <About />

        </>
    )
}