import "../styles/main.css"
import React from 'react';
import ReactDOM from "react-dom/client";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import { QueryClient, QueryClientProvider } from "react-query";
import App from "./main.tsx"

const Query_Client = new QueryClient();

let Root_Element = document.getElementById("root");
let Root_Container = createRoot(Root_Element)

//Note Uncomment underneath to turn on stict mode
// Root_Container.render(<StrictMode><App /></StrictMode>)

Root_Container.render(<QueryClientProvider client={Query_Client}>
                        <App />
                        </QueryClientProvider>)




