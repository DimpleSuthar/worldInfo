import FooterCard from "../FooterCard";

export default function Footer(){
    let date=new Date();
    let year=date.getFullYear();
    return<footer>
    <div className="container grid grid-three-column">
   <FooterCard footerPara={"Call us"} footerSpan={"+91-8698346785"}  footerIcon={"Call us"}/>
   <FooterCard footerPara={"Find us"} footerSpan={"Indore, MadhyaPradesh"} footerIcon={"Find us"}/>
   <FooterCard footerPara={"Mail us"} footerSpan={" dimple.suthar12@gmail.com"} footerIcon={"Mail us"}/>
   </div>
   <hr />
   <div className="footer-bottom">
   <div className=" container grid grid-two-column">
    <p>©{year} Dimple Mistry. All rights reserved.</p>
    <p>Terms of Service | Privacy Policy</p>
    
   </div>
   </div>
    </footer>
}