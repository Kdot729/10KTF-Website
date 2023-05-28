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
const myElement = document.getElementById("testing");
console.log(myElement)
render(<App />, myElement)
})