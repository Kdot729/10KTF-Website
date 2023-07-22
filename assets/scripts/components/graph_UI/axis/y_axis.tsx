import { scaleLinear } from "d3";
import { useEffect, useState } from "react";
import { Retrieve_Data_from_Django_Rest_API } from "../../data/data";
import { useParams } from "react-router-dom"
import { Extract_Upper_Bound_of_Data} from "../../data/manipulation";
export function Generate_Y_Axis(Max_Value: any)
{
    let Y_Axis_Generator = scaleLinear()
            .domain([0, Max_Value])
            .range([innerHeight - 95, 0])
            .nice();

    return Y_Axis_Generator

}

export function Create_Y_Axis()
{
//     let [Maximum_X_Value, Set_Maximum_X_Value] = useState(0)

//     useEffect(() => 
//     {
//       let Retrieve_Data = 
//       async () => 
//       {
//         let { NFT } = useParams()
//         let data = await Retrieve_Data_from_Django_Rest_API(NFT);

  
//         let Upper_Bound = await Extract_Upper_Bound_of_Data(await data, "ETH");
//         Set_Maximum_X_Value(Upper_Bound)

//       };
//       Retrieve_Data();
//     }, []);
    // console.log(props.max)

    let Y_Axis_Generator = scaleLinear()
            .domain([0, 25])
            .range([innerHeight - 95, 0])
            .nice(); 

    let Rendered_Y_Axis = 
    Y_Axis_Generator
    .ticks()
    .map(Y_Tick_Value => 
    {

    let Transforming_and_Translating = `translate(0,${Y_Axis_Generator(Y_Tick_Value)})`
    let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

    return (
            <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Transforming_and_Translating }>
                <line x2={ innerWidth } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                <text style={ { textAnchor: 'end' } } x={-5} dy=".32em">{ Y_Tick_Value }</text>
            </g>
            )  
    })

    return(<g className="y-tick-container">
            {/* {Maximum_X_Value !=0 ? Rendered_Y_Axis : <></>} */}
            {/* { Rendered_Y_Axis } */}
            </g>
        )
}
