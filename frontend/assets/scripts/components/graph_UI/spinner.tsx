import { interpolatePuBu } from "d3";
import { SVGProps } from "react";

export function Wait_for_Data<JSON_Data extends {length: number}>({Data, Component, Class_Name}: {Data: JSON_Data, Component: JSX.Element[], Class_Name: string}): JSX.Element
{
    return Data.length == 0 ? <Spinner /> : <g className={Class_Name}>{Component}</g>
}

export const Spinner = (props: SVGProps<SVGSVGElement>): JSX.Element =>
{
	return (
            <svg xmlns="http://www.w3.org/2000/svg" x={innerWidth / 5.63} y={innerHeight / 5.3} viewBox="0 0 50 50" {...props}>
                
                {/*#region 1 */}
                <rect width={7.33} height={7.33} x={1} y={1} fill={interpolatePuBu(0.70)}>
                    <animate id="svgSpinnersBlocksWave0" attributeName="x" begin="0;svgSpinnersBlocksWave1.end+0.15s" dur="0.45s" values="1;4;1"></animate>
                    <animate attributeName="y" begin="0;svgSpinnersBlocksWave1.end+0.15s" dur="0.45s" values="1;4;1"></animate>
                    <animate attributeName="width" begin="0;svgSpinnersBlocksWave1.end+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                    <animate attributeName="height" begin="0;svgSpinnersBlocksWave1.end+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                </rect>
                {/* #endregion */}

                {/*#region 3L */}
                <rect width={7.33} height={7.33} x={8.33} y={1} fill={interpolatePuBu(0.75)}>
                    <animate attributeName="x" begin="svgSpinnersBlocksWave0.begin+0.075s" dur="0.45s" values="8.33;11.33;8.33"></animate>
                    <animate attributeName="y" begin="svgSpinnersBlocksWave0.begin+0.075s" dur="0.45s" values="1;4;1"></animate>
                    <animate attributeName="width" begin="svgSpinnersBlocksWave0.begin+0.075s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                    <animate attributeName="height" begin="svgSpinnersBlocksWave0.begin+0.075s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                </rect>
                <rect width={7.33} height={7.33} x={1} y={8.33} fill={interpolatePuBu(0.75)}>
                    <animate attributeName="x" begin="svgSpinnersBlocksWave0.begin+0.075s" dur="0.45s" values="1;4;1"></animate>
                    <animate attributeName="y" begin="svgSpinnersBlocksWave0.begin+0.075s" dur="0.45s" values="8.33;11.33;8.33"></animate>
                    <animate attributeName="width" begin="svgSpinnersBlocksWave0.begin+0.075s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                    <animate attributeName="height" begin="svgSpinnersBlocksWave0.begin+0.075s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                </rect>
                <rect width={7.33} height={7.33} x={8.33} y={8.33} fill={interpolatePuBu(0.75)}>
                    <animate attributeName="x" begin="svgSpinnersBlocksWave0.begin++0.075s" dur="0.45s" values="8.33;11.33;8.33"></animate>
                    <animate attributeName="y" begin="svgSpinnersBlocksWave0.begin++0.075s" dur="0.45s" values="8.33;11.33;8.33"></animate>
                    <animate attributeName="width" begin="svgSpinnersBlocksWave0.begin++0.075s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                    <animate attributeName="height" begin="svgSpinnersBlocksWave0.begin++0.075s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                </rect>
                {/* #endregion */}

                {/*#region 5L */}
                <rect width={7.33} height={7.33} x={15.66} y={1} fill={interpolatePuBu(0.8)}>
                    <animate attributeName="x" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="15.66;18.66;15.66"></animate>
                    <animate attributeName="y" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="1;4;1"></animate>
                    <animate attributeName="width" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                    <animate attributeName="height" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                </rect>
                <rect width={7.33} height={7.33} x={1} y={15.66} fill={interpolatePuBu(0.8)}>
                    <animate attributeName="x" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="1;4;1"></animate>
                    <animate attributeName="y" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="15.66;18.66;15.66"></animate>
                    <animate attributeName="width" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                    <animate attributeName="height" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                </rect>
                <rect width={7.33} height={7.33} x={15.66} y={8.33} fill={interpolatePuBu(0.8)}>
                    <animate attributeName="x" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="15.66;18.66;15.66"></animate>
                    <animate attributeName="y" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="8.33;11.33;8.33"></animate>
                    <animate attributeName="width" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                    <animate attributeName="height" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                </rect>
                <rect width={7.33} height={7.33} x={8.33} y={15.66} fill={interpolatePuBu(0.8)}>
                    <animate attributeName="x" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="8.33;11.33;8.33"></animate>
                    <animate attributeName="y" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="15.66;18.66;15.66"></animate>
                    <animate attributeName="width" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                    <animate attributeName="height" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                </rect>
                <rect width={7.33} height={7.33} x={15.66} y={15.66} fill={interpolatePuBu(0.8)}>
                    <animate id="svgSpinnersBlocksWave1" attributeName="x" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="15.66;18.66;15.66"></animate>
                    <animate attributeName="y" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="15.66;18.66;15.66"></animate>
                    <animate attributeName="width" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                    <animate attributeName="height" begin="svgSpinnersBlocksWave0.begin+0.15s" dur="0.45s" values="7.33;1.33;7.33"></animate>
                </rect>
                {/* #endregion */}

            </svg>
            )
}