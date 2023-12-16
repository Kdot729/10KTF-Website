from ..superclass import Query
import pandas as panda
import numpy, xarray, math


panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

class Monthly_Volume(Query):
    
    X_Axis_Key = "Month Year"
    Y_Axis_Key = "ETH"
    ETH_Columns = ["Non Cumulative ETH", "Cumulative ETH"]
    Weekday_Number_String = "Weekday Number"

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Retrieve_Query_Statement(self):

        self.Query_Statement = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "{self.X_Axis_Key}",
                    To_Char(date, 'ID') AS "{self.Weekday_Number_String}",
                    ROUND(SUM(ETH)::numeric, 2) as "{self.Y_Axis_Key}"
                    FROM {self.NFT}
                    GROUP BY "{self.X_Axis_Key}", "{self.Weekday_Number_String}"
                    ;""")
    
    def Format_Data_for_Frontend(self):
        self.Pivot_Table()
        self.Change_Columns_Name()
        self.Use_Xarray_for_Coordinates_Data()
        self.Frontend_Data = self.Creating_Data_for_Graph() 

    def Create_X_Axis_Values(self):
        return self.List_of_Months
    
    def Create_Y_Axis_Values(self):

        #Important Exact_Number_of_Ticks needs to be exactly 8
        #TODO Need to find a way to render graph correcly with a different number of ticks
        Exact_Number_of_Ticks = 8

        Maximum_Volume = self.Converted_X_Array.max()
        # Divisble =  math.ceil(Maximum_Volume / Exact_Number_of_Ticks)
        # print(math.ceil(Maximum_Volume), Divisble)
        # Max_Y_Value = Divisble * Exact_Number_of_Ticks
        
        # Y_Axis = numpy.arange(0, Max_Y_Value, Divisble).tolist()

        #! Code below is working. Uncomment below
        self.Maximum_ETH = numpy.round(math.ceil(Maximum_Volume / 50)) * 50

        #Note Linear Y axis needs to have exactly 8 ticks
        #Note Divide by 8 to get a number then round it to nearest 50th or something
        #Note Then multiply the rounded number by 8 for the new Maximum_Volume
        Divisble = self.Maximum_ETH / Exact_Number_of_Ticks
        self.Incrementor = int(round(float(Divisble) / 50) * 50)
        self.Max_Y_Value = self.Incrementor * Exact_Number_of_Ticks

        #Note Minimum will always be 0
        # Y_Axis = numpy.arange(0, Max_Y_Value, Incrementor).tolist()

        # return Y_Axis
    
    def Format_Data_for_Coordinates(self):

        Month_Incrementer = 0
        Data_to_Create_Coordinates = {}

        for Month_Year in self.Converted_X_Array:

            Current_Month = self.List_of_Months[Month_Incrementer]
            Month_Incrementer += 1
            Weekday_Incrementer = 0

            Data_to_Create_Coordinates.update({Current_Month: {}})

            for Weekday in Month_Year:

                Current_Weekday = self.Names_of_Weekday[Weekday_Incrementer]

                Data_to_Create_Coordinates[Current_Month].update(  
                                                    {
                                                        Current_Weekday: 
                                                        {
                                                            self.ETH_Columns[0]: Weekday.values[0],
                                                            self.ETH_Columns[1]: Weekday.values[1]
                                                        }
                                                    })                                              
                Weekday_Incrementer += 1

        return Data_to_Create_Coordinates

    def Pivot_Table(self):

        self.Dataframe = panda.pivot_table(self.Dataframe,
                                                    values=[self.Y_Axis_Key],                          
                                                    index=[self.X_Axis_Key],
                                                    columns=[self.Weekday_Number_String], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        
        #Note "droplevel()" removes "Day of Week Sum of Month"
        self.Dataframe.columns = self.Dataframe.columns.droplevel(0)

        self.Dataframe = self.Dataframe.reset_index()
    
    def Change_Columns_Name(self):

        #Note Removes "column name", "Weekday Nnumber" and sets it to none
        self.Dataframe.columns.name = None

        self.Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(self.Dataframe, [self.X_Axis_Key])

        self.List_of_Months = self.Dataframe[self.X_Axis_Key].values.tolist()

        Combined_Arrays = zip(self.Dataframe.columns[1:len(self.Names_of_Weekday) + 1], self.Names_of_Weekday)
        Rename_Columns = dict(Combined_Arrays)
        self.Dataframe.rename(columns=Rename_Columns, inplace=True)
    
    def Use_Xarray_for_Coordinates_Data(self):

        Non_Cumulative_ETH = self.Dataframe.iloc[:, 1:8].values.tolist()

        Cumulative_ETH = self.Dataframe[self.Names_of_Weekday].cumsum(axis="columns").values.tolist()

        Unstack = numpy.dstack((Non_Cumulative_ETH, Cumulative_ETH))

        self.Converted_X_Array = xarray.DataArray(
                                                Unstack, 
                                                name=self.Y_Axis_Key, 
                                                dims=[self.X_Axis_Key, "Weekday", "ETH Columns"], 
                                                coords=[self.List_of_Months, self.Names_of_Weekday, self.ETH_Columns]
                                            )
    

