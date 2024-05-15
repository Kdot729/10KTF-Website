export type Getting_Key_of_Type_Alias<Type, Key_in_Type extends keyof Type> = keyof Pick<Type, Key_in_Type>;

export function Array_Includes<Superset extends Subset, Subset>(Array: ReadonlyArray<Superset>, Element_in_Array: Subset): Element_in_Array is Superset
{
    return Array.includes(Element_in_Array as Superset);
};

export type Getting_Value_of_Type_Alias<Type_Alias> = Type_Alias[keyof Type_Alias];

export type Index_Signature_Rectangle<Dictionary> = 
{
    readonly [key: string]: Getting_Value_of_Type_Alias<Dictionary>;
}   & Dictionary;

export type Map_to_Array<Type> =  
{
    [Property in keyof Type]: Type[Property][];
};

//Note Y axis will always start at 0 unless it's heatmap
//Note It will have have 8 elements because of the function "Create_Linear_Y_Axis_Values"
export type Y_Tuple = readonly [0, number, number, number, number, number, number, number];

export type Map_Key_to_Value<Keys extends string, Value> =  
{
    [Property in Keys]: Value;
};

export type Index_Signature_REST_API<API> = API & {[key: string]: API[keyof API]};