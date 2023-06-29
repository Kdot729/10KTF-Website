import { createContext, useContext, useState, useRef, useEffect, ReactNode } from "react";
import { Provider, useSelector, useDispatch} from 'react-redux'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import {connect} from "react-redux";
import { Set_Class_Name } from "../../redux/actions";



export default function Grid_Container(properties: any)
{
    let Sidebar_Reference = useRef(null)

    // const InputText = React.forwardRef((props, ref) => (
    // <input ref={ref} {...props} />
    // ));

    return(
        <div ref={Sidebar_Reference} id="sidebar" className="collapsed-sidebar">
            {properties.children}
        </div>

    )


}

const mapStateToProps = (state: any) => {
    return {
        Class_Name: state.Class_Name,
    };
  };
  
  const mapDispatchToProps = (dispatch: any) => {
      return 
      {
          Set_Class_Name: (Class_Name: string) => 
          {
              dispatch(Set_Class_Name(Class_Name));
          }
      };
  };
  
connect(mapStateToProps, mapDispatchToProps)(Grid_Container);