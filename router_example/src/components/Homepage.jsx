import './Homepage.css'
import Useeffect from './Useeffect';
import Counter from './counter';
function Homepage(){
     

    return <>
    <div className="nav">
        <div className="item">home</div>
        <div className="item">about</div>
        <div className="item">contact</div>
    </div>
    <div className="container">
        <h1>wellcome to Home Page</h1>
        <p>this is para</p>
    </div>
  <Counter/>

    </>
}

export default Homepage;