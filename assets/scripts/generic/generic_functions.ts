export function Split_Url(): string[]
{
    let String_Url = window.location.href;
    return String_Url.split("/");
}