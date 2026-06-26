import Ad from '../components/Ad'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContactForm from "../components/contact/contact-form";
import ContactSidebar from '../components/contact/contact-sidebar';

export default function Contact(){
    return(
        <div>
            <Ad />
            <Navbar />
                <div className='flex items-center justify-around  m-30'>
                    <ContactSidebar />
                    <ContactForm />        
                </div>
            <Footer />
        </div>
    )
}