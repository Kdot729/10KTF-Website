from ..superclass import Dataframe

class Basic_Scatter(Dataframe):

        def __init__(self, Dataframe_for_Graph): 
                super().__init__(Dataframe_for_Graph)

        def Modify_Dataframe(self):
                Years_and_Months = self.Truncate_Timestamp_for_Abbreviated_Month_and_Year()
                self.Dataframe.insert(5, "Month Year", Years_and_Months, True)