import React, { Component } from "react";
import { render } from "react-dom"
import * as $ from "jquery";

export default class App extends Component
{
    constructor(props)
    {
        super(props);
    }

    render()
    {
        return <h1>Testing react Code</h1>
    }
}
$(document).ready(function() 
{   


//Note $("#testing")[0] returns a HTML DOM Object
//Note $("#testing") returns a jQuery Object
let HTML_Dom_Object = $("#testing")[0]
render(<App />, HTML_Dom_Object)
})