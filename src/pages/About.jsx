import AboutStatus from "../components/about/about-status"
import AboutHero from "../components/about/about-hero"
import Ad from "../components/Ad"
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AboutStaff from "../components/about/about-staff"
import AboutServices from "../components/about/about-services"


export default function About(){
    return(
        <div>
            <Ad />
            <Navbar />
            <AboutHero />
            <AboutStatus />
            <AboutStaff />
            <AboutServices />
            <Footer />
        </div>
    )
}