import Greeting from './components/Greeting';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Card from './components/Card';
import Button from './components/Button';
import Banner from './components/Banner';
import Testimonial from './components/Testimonial';

function App() {
  return (
    <div>
      <NavBar />
      <Greeting />
      <Banner message="Welcome to our app!" backgroundColor="lightblue" />
      <Card image="https://via.placeholder.com/150" title="Product" description="Description of product" />
      <Button style="primary" size="large">Click me</Button>
      <Testimonial quote="Great app!" name="John Doe" photo="https://via.placeholder.com/50" />
      <Footer />
    </div>
  )
}

export default App
