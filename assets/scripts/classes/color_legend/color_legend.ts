export abstract class Color_Legend
{
    abstract Color_Palette: d3.ScaleOrdinal<string, unknown, never>;
    abstract Stacked_Data: any;

    abstract Create_Color_Palette(): void
    abstract Stack_Data(): void

    public get Get_Color_Palette(): d3.ScaleOrdinal<string, unknown, never>
    {
        return this["Color_Palette"]
    }

    public get Get_Stack_Data(): any
    {
        return this["Stacked_Data"]
    }
}
