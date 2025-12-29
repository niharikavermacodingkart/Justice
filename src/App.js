
import './App.css';
import Header from './components/Header.jsx';  
import Footer from './components/Footer.jsx';
// import Contact from './components/Contact/Contact.jsx';
import Carousel from './components/Carousel/Carousel.jsx';
import Services from './components/Service/Services.jsx';
import Action from './components/Action/Action.jsx';
import Team from './components/Team/Team.jsx';
import Testimonial from './components/Testimonial/Testimonial.jsx';
// import Features from './components/features/Features.jsx';
// import Appointment from './components/Appointment/Appointment.jsx';
// import About from './components/About/About.jsx';
// import PageHeader from './components/PageHeader/PageHeader.jsx';
function App() {
  return (
    <div className="App">
     <h1>hello</h1>
     <Header/>
       {/* <Features/> */}
       {/* <Appointment/> */}
       {/* <About/> */}
       {/* <PageHeader/> */}
       {/* <Contact/> */}
       {/* <Carousel/> */}
       {/* <Services/> */}
       {/* <Action/> */}
       {/* <Team/> */}
       <Testimonial/>
     <Footer/>
  

    </div>
  );
}

export default App;
