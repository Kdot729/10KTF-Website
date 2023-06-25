import Images_Generator from "./images_generator"
import Parent_of_Grid from './parent_of_grid';

export default function Collection3_Grid()
{
    let Images_URL = Images_Generator()

    return(
            <Parent_of_Grid grid_type="collection3-grid">
            <div className="collapsed-stockroom">
                <img src={Images_URL.combat_boots} className="stockroom-images" alt="combat-boots"></img>
                <span className="stockroom-text" style={{display: "none"}}>Collection 3</span>
            </div>
            <div className="hover-sidebar">
                <div className="stockroom-header">
                    <div className="first-stockroom-item">
                        <img src={Images_URL.combat_helmet} className="stockroom-images" alt="combat-helmet"></img>
                        <span className="stockroom-text" id="combat-helmet-text">Combat Helmet</span>
                    </div>
                    <div className="second-stockroom-item">
                        <img src={Images_URL.kevlar_vest} className="stockroom-images" alt="kevlar-vest"></img>
                        <span className="stockroom-text" id="kevlar-vest-text">Kevlar Vest</span>
                    </div>
                    <div className="third-stockroom-item">
                        <img src={Images_URL.pilot_helmet} className="stockroom-images" alt="pilot-helmet"></img>
                        <span className="stockroom-text" id="pilot-helmet-text">Pilot Helmet</span>
                    </div>
                    <div className="fourth-stockroom-item">
                        <img src={Images_URL.sock_full_of_doorknobs} className="stockroom-images" alt="sock-full-of-doorknobs"></img>
                        <span className="stockroom-text" id="sock-full-of-doorknobs-text">Sock Full of Doorknobs</span>
                    </div>
                    <div className="fifth-stockroom-item">
                        <img src={Images_URL.fomo_sword} className="stockroom-images" alt="fomo-sword"></img>
                        <span className="stockroom-text" id="foamo-sword-text">Fo(a)mo Sword</span>
                    </div>
                    <div className="sixth-stockroom-item">
                        <img src={Images_URL.flamethrower} className="stockroom-images" alt="flamethrower"></img>
                        <span className="stockroom-text" id="flamethrower-text">Flamethrower</span>
                    </div>
                    <div className="seventh-stockroom-item">
                        <img src={Images_URL.combat_boots} className="stockroom-images" alt="combat-boots"></img>
                        <span className="stockroom-text" id="combat-boots-text">Combat Boots</span>
                    </div>
                </div>
                <div className="stockroom-graphs">
                    <div className="scatter-layer">
                        <span>Scatter</span>
                        <div className="graph-links">
                            <a target="_blank">Basic</a>
                        </div>
                    </div>
                    <div className="bar-layer">
                        <span>Bar</span>
                        <div className="graph-links">
                            <a target="_blank">Volume</a>
                            <a target="_blank">Transactions</a>
                        </div>
                    </div>
                </div>
            </div>
            </Parent_of_Grid>
    )
}