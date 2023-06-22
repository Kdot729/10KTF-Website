export default function Arrow_Grid()
{
    return(
            <div id="arrow-header" className="collapsed-arrow-header">
                <button id="arrow-button" className="button-style">
                    <i id="arrow" className="fas fa-angles-right arrow-sizing"></i>
                </button>
                <span className="stockroom-text" style={{display: "none"}}>Collapse</span>

            </div>
        )
}