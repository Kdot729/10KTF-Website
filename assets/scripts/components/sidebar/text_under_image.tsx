import { useState } from "react";
import { useGrid } from "../data/custom_hook";

export function Text_Under_Image(): JSX.Element
{
    const [isToggle, {
		Hide_Grid
	  }] = useGrid(false);


    let Text_for_Category = <div className="div-holding-span-for-text" onMouseEnter={ Hide_Grid }>
                                {/* CSS Look up @Category-Span to see the CSS affecting this span */}
                                <span></span>
                            </div>


let Text_Under_Image = isToggle ? Text_for_Category : null

    return Text_Under_Image
}