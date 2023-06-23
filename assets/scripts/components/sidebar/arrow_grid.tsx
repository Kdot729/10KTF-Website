import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
// import sayHello from '../../sidebar/testing'
export default function Arrow_Grid()
{

    console.log("wtf")
    
    function sayHello()
    {
        console.log("ok")
    }

    return(
            <div id="arrow-header" className="collapsed-arrow-header">
                <button id="arrow-button" className="button-style" onClick={sayHello}>OK
                {/* /* <FontAwesomeIcon icon={faAnglesRight} id="arrow" className="arrow-sizing"/> */ 
                    /* <i id="arrow" className="fas fa-angles-right arrow-sizing"></i> */}
                </button> 
                {/* <span className="stockroom-text" style={{display: "none"}}>Collapse</span> */}
            </div>
        )
}