from ..superclass import Query
import pandas as panda
import numpy, xarray, math


panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

class Monthly_Volume(Query):
    
    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):

        self.Hold_Query = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "Month Year",
                    To_Char(date, 'ID') AS "Weekday Nnumber",
                    ROUND(SUM(ETH)::numeric, 2) as "Day of Week Sum of Month"
                    FROM {self.NFT}
                    GROUP BY "Month Year", "Weekday Nnumber"
                    ;""")
    
    #TODO Split the function. A function to pivot the table. A function to rename the columns
    #TODO Nest the dictionary with the Axis title. Example, X_Axis: {Month_Year: Data}
    def Monthly_Volume_Query(self):

        Database_Connection = self.Alchemy_Engine.connect()
        Monthy_Volume_Dataframe = panda.read_sql(self.Hold_Query, Database_Connection)

        Monthy_Volume_Dataframe = self.Pivot_Table(Monthy_Volume_Dataframe)

        #Note Removes "column name", "Weekday Nnumber" and sets it to none
        Monthy_Volume_Dataframe.columns.name = None

        Monthy_Volume_Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(Monthy_Volume_Dataframe, ["Month Year"])

        List_of_Months = Monthy_Volume_Dataframe["Month Year"].values.tolist()

        Names_of_Weekday = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

        Rename_Columns = dict(zip(Monthy_Volume_Dataframe.columns[1:len(Names_of_Weekday) + 1], Names_of_Weekday))
        Monthy_Volume_Dataframe.rename(columns=Rename_Columns, inplace=True)

        Non_Cumulative_ETH = Monthy_Volume_Dataframe.iloc[:, 1:8].values.tolist()

        Cumulative_ETH = Monthy_Volume_Dataframe[Names_of_Weekday].cumsum(axis="columns").values.tolist()

        ETH_Columns = ["Non Cumulative ETH", "Cumulative ETH"]
        
        Unstack = numpy.dstack((Non_Cumulative_ETH, Cumulative_ETH))

        Dimension_Names = [List_of_Months, Names_of_Weekday, ETH_Columns]

        Converted_X_Array = xarray.DataArray(
                                                Unstack, 
                                                name="ETH Value", 
                                                dims=["Month-Year", "Weekdays", "ETH Columns"], 
                                                coords=Dimension_Names
                                            )

        Monthly_Volume_Data_to_Create_Graph =   {
                                                    "X Axis": List_of_Months,
                                                    "Y_Axis": self.Create_Axis_Values(Converted_X_Array)
                                                }

        Monthly_Volume_Data_to_Create_Graph["Data_to_Create_Coordinates"] = self.Format_Data_into_Dictionary_for_Coordinates(Converted_X_Array, Dimension_Names)
        return Monthly_Volume_Data_to_Create_Graph

    def Pivot_Table(self, Monthy_Volume_Dataframe):

        Monthy_Volume_Dataframe = panda.pivot_table(Monthy_Volume_Dataframe,
                                                    values=["Day of Week Sum of Month"],                          
                                                    index=["Month Year"],
                                                    columns=["Weekday Nnumber"], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        
        #Note "droplevel()" removes "Day of Week Sum of Month"
        Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.droplevel(0)

        Monthy_Volume_Dataframe = Monthy_Volume_Dataframe.reset_index()

        return Monthy_Volume_Dataframe

    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        self.Query_Result_as_Array_of_Dictionaries = self.Monthly_Volume_Query()


    def Create_Axis_Values(self, Converted_X_Array):

        Minimum_Volume = Converted_X_Array.min()
        Maximum_Volume = Converted_X_Array.max()

        Maximum_Volume = numpy.round(math.ceil(Maximum_Volume / 50)) * 50

        Y_Axis = numpy.arange(Minimum_Volume, Maximum_Volume + 50, 50).tolist()

        return Y_Axis
    
    def Format_Data_into_Dictionary_for_Coordinates(self, Converted_X_Array, Dimension_Names):

        #Note Array Deconstructor
        List_of_Months, Names_of_Weekday, ETH_Columns = Dimension_Names

        Month_Incrementer = 0
        Data_to_Create_Coordinates = {}

        for Month_Year in Converted_X_Array:

            Current_Month = List_of_Months[Month_Incrementer]
            Month_Incrementer += 1
            Weekday_Incrementer = 0

            Data_to_Create_Coordinates.update({Current_Month: {}})

            for Weekday in Month_Year:

                Current_Weekday = Names_of_Weekday[Weekday_Incrementer]

                Data_to_Create_Coordinates[Current_Month].update(  
                                                    {
                                                        Current_Weekday: 
                                                        {
                                                            ETH_Columns[0]: Weekday.values[0],
                                                            ETH_Columns[1]: Weekday.values[1]
                                                        }
                                                    })                                              
                Weekday_Incrementer += 1

        return Data_to_Create_Coordinates

