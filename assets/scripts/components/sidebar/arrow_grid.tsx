import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
export default function Arrow_Grid()

{
    return(
            <div id="arrow-header" className="collapsed-arrow-header">
                <button id="arrow-button" className="button-style">
                <FontAwesomeIcon icon={faAnglesRight} id="arrow" className="arrow-sizing"/>
                    {/* <i id="arrow" className="fas fa-angles-right arrow-sizing"></i> */}
                </button>
                <span className="stockroom-text" style={{display: "none"}}>Collapse</span>
            </div>
        )
}