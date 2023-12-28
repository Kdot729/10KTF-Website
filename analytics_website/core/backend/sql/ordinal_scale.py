from .superclass import Query

class Bar(Query):

    #TODO Need to make superclass bar function Creating_Data_for_Graph
    def Creating_Data_for_Graph(self):
        Data_to_Create_Graph =  {
                                    "X Axis": {self.X_Axis_Key: self.Create_X_Axis_Values()},

                                    #Note Reversing array because d3 renders top to bottom
                                    #Note The last element in the array will be at the top of the y axis
                                    #Note The first element in the array will be at the bottom of the y axis
                                    "Y Axis": {self.Y_Axis_Key: self.Create_Linear_Y_Axis_Values()[::-1]}
                                }

        Data_to_Create_Graph["Data to Create Coordinates"] = self.Format_Data_for_Coordinates()
        Data_to_Create_Graph["Ordinal Domain"] = self.Ordinal_Domain
        Data_to_Create_Graph["Ordinal Range"] = self.Ordinal_Range

        return Data_to_Create_Graph