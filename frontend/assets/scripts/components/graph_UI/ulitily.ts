type Child_Components = { children: JSX.Element[] };

export function Render_Child_Components(properties: Child_Components): JSX.Element[]
{
    return properties.children
};

export function Determine_Width_of_SVG_Accounting_for_Sidebar(): number
{
    return innerWidth - 100;
};
