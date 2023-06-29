
let Class_Reducer = (state = 
                {
                    Class_Name: "Collapse",

                }, action: any) => 
                {
                    switch (action.type) {
                        case "Collapse":
                            state = 
                            {

                                Class_Name: action.payload,
                            };
                            break;
                        case "Expand":
                            state = 
                            {
                                Class_Name: action.payload,
                            };
                            break;
                    }
                    return state;
                };

export default Class_Reducer;