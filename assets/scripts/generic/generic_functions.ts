export function Split_Url(): string[]
{
    let String_Url = window.location.href;

    //Note Split "String_Url" off the delimiter "/"
    return String_Url.split("/");
}