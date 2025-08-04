import { CiLocationOn } from "react-icons/ci";
import { IoMdCall } from "react-icons/io";
import { CiMail } from "react-icons/ci";
export default function FooterCard(props) {
    const footerIcons={
        "Call us": <IoMdCall />,
        "Find us": <CiLocationOn />,
        "Mail us": <CiMail />
    }
    return (
    <div className="footer-card">
        <div className="footer-icon">{footerIcons[props.footerIcon]}</div>
        <div>
            <p> {props.footerPara}</p>
            <span>{props.footerSpan}</span>
        </div>
    </div>
    )   
}