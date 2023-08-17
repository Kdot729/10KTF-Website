import { useState } from "react";

function Text_Under_Image()
{
    let [Display_for_Category_Text, Set_Display_for_Category_Text] = useState(false);

    let Hide_Grid = () => { Set_Display_for_Category_Text(false) 
    };

    let Text_for_Category = <>
    <div className="div-holding-span-for-text" onMouseEnter={ Hide_Grid }>
        {/* CSS Look up @Category-Span to see the CSS affecting this span */}
        <span>{ word_for_span }</span>
    </div>
    </>

    let Text_Under_Image = Display_for_Category_Text ? Text_for_Category : null

    return Text_Under_Image
}