export type Getting_Key_of_Type_Alias<Type, Key_in_Type extends keyof Type> = keyof Pick<Type, Key_in_Type>;

export function Array_Includes<Superset extends Subset, Subset>(Array: ReadonlyArray<Superset>, Element_in_Array: Subset): Element_in_Array is Superset
{
    return Array.includes(Element_in_Array as Superset);
};

export type Getting_Value_of_Type_Alias<Type_Alias> = Type_Alias[keyof Type_Alias];