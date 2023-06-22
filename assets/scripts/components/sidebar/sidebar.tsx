import Arrow_Grid from "./arrow_grid"

export default function Sidebar()
{
{
    return(
       <div id="sidebar" className="collapsed-sidebar">
        <Arrow_Grid />


       
       </div>

    )

}
}



<div class="collapsed-tool-grid" id="tool-grid">
<div class="collapsed-stockroom" id="abc">
    
    <!--Note 2 dots because we inherit from "base.html" which means we reference from that file -->
    <img class="stockroom-images" alt="tape"></img>

    <!--Note Need to do inline css for display or it won't work -->
    <span class="stockroom-text" style="display: none;">Tools</span>
</div>
<div class="hover-sidebar">
    <div class="stockroom-header">
        <div class="first-stockroom-item">

            <!--Note 2 dots because we inherit from "base.html" which means we reference from that file -->
            <img class="stockroom-images" alt="thimble"></img>
            
            <span class="stockroom-text" id="thimble-text">Thimble</span>
        </div>
        <div class="second-stockroom-item">

            <!--Note 2 dots because we inherit from "base.html" which means we reference from that file -->
            <img class="stockroom-images" alt="scissor"></img>

            <span class="stockroom-text" id="scissor-text">Scissor</span>
        </div>
        <div class="third-stockroom-item">

            <!--Note 2 dots because we inherit from "base.html" which means we reference from that file -->
            <img class="stockroom-images" alt="tape"></img>

            <span class="stockroom-text" id="tape-text">Tape</span>
        </div>
    </div>
    <div class="stockroom-graphs">
        <div class="scatter-layer">
            <span>Scatter</span>
            <div class="graph-links">
                <a target="_blank">Basic</a>
            </div>
        </div>
        <div class="bar-layer">
            <span>Bar</span>
            <div class="graph-links">
                <a target="_blank">Volume</a>
                <a target="_blank">Transactions</a>
            </div>
        </div>
        <div class="heatmap-layer">
            <span>Heatmap</span>
            <div class="graph-links">
                <a target="_blank">Heatmap</a>
            </div>
        </div>

        
    </div>
</div>
</div> 