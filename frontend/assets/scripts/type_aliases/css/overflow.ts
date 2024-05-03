import { CSSProperties } from "react";

export type Overflow_Values = "visible" | "hidden" | "scroll" | "auto";

type Visible_Overflow = Extract<Overflow_Values, "visible">;

export type Override_Root_CSS_Overflow_to_Visible = Pick<CSSProperties, "overflow"> &
                                                    {
                                                        "overflow": Visible_Overflow
                                                    };