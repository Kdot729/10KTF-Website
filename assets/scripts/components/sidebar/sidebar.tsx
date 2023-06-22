export default function Sidebar()
{
{
    return(
       <div id="sidebar" className="collapsed-sidebar">
        <Arrow_Sidebar />


       
       </div>

    )

}
}

function Arrow_Sidebar()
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