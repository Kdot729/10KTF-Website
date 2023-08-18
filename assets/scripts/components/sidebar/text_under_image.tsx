import { useState } from "react";
import { useGrid } from "../data/custom_hook";

export function Text_Under_Image(properties: any): JSX.Element
{
    let { word_for_span } = properties;

    const [isToggle, {
		Hide_Grid
	  }] = useGrid(false);

    let Text_for_Category = <div className="div-holding-span-for-text" onMouseEnter={ Hide_Grid }>
                                {/* CSS Look up @Category-Span to see the CSS affecting this span */}
                                <span>{ word_for_span }</span>
                            </div>

    return Text_for_Category
}