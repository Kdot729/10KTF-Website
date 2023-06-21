export abstract class Color_Legend
{
    abstract Color_Palette: d3.ScaleOrdinal<string, unknown, never> | d3.ScaleLinear<number, number, never>;

    //Note "?" means it's optional
    Stacked_Data?: any;

    abstract Create_Color_Palette(): void
    Stack_Data?(): void

    public get Get_Color_Palette(): d3.ScaleOrdinal<string, unknown, never> | d3.ScaleLinear<number, number, never>
    {
        return this["Color_Palette"]
    }

    public get Get_Stack_Data(): any
    {
        return this["Stacked_Data"]
    }
}
