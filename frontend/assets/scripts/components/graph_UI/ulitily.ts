export function Render_Children(properties: any): JSX.Element
{
    return properties.children
};

export function Determine_Width_of_SVG_Accounting_for_Sidebar(): number
{
    return innerWidth - 100;
};
