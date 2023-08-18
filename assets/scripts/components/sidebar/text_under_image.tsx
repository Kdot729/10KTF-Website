import { useState } from "react";
import { useGrid } from "../data/custom_hook";

export function Text_Under_Image(properties: any): JSX.Element
{
    let { category_name } = properties;

    let [isToggle, {
      setToggle,
		Hide_Grid
	  }] = useGrid(false);

    // onMouseEnter={ Hide_Grid }

    let Text_for_Category = <div className="div-holding-span-for-text" onMouseEnter={ setToggle }>
                                {/* CSS Look up @Category-Span to see the CSS affecting this span */}
                                <span>{ category_name }</span>
                            </div>

    // let Testing = isToggle ? Text_for_Category : null;
    // let Testing = setToggle ? Text_for_Category : null
    return Text_for_Category
}