from ..superclass import Query
import pandas as panda
import numpy, xarray, math


panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

class Monthly_Volume(Query):
    
    Month_Year_String = "Month Year"
    ETH_String = "ETH"
    ETH_Columns = ["Non Cumulative ETH", "Cumulative ETH"]
    Weekday_Number_String = "Weekday Number"

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):

        self.Hold_Query = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "{self.Month_Year_String}",
                    To_Char(date, 'ID') AS "{self.Weekday_Number_String}",
                    ROUND(SUM(ETH)::numeric, 2) as "{self.ETH_String}"
                    FROM {self.NFT}
                    GROUP BY "{self.Month_Year_String}", "{self.Weekday_Number_String}"
                    ;""")
    
    def Monthly_Volume_Query(self):

        Database_Connection = self.Alchemy_Engine.connect()

        self.Monthy_Volume_Dataframe = panda.read_sql(self.Hold_Query, Database_Connection)
        self.Pivot_Table()
        self.Change_Columns_Name()
        self.Use_Xarray_for_Coordinates_Data()

        return self.Creating_Data_for_Graph()

    def Pivot_Table(self):

        self.Monthy_Volume_Dataframe = panda.pivot_table(self.Monthy_Volume_Dataframe,
                                                    values=[self.ETH_String],                          
                                                    index=[self.Month_Year_String],
                                                    columns=[self.Weekday_Number_String], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        
        #Note "droplevel()" removes "Day of Week Sum of Month"
        self.Monthy_Volume_Dataframe.columns = self.Monthy_Volume_Dataframe.columns.droplevel(0)

        self.Monthy_Volume_Dataframe = self.Monthy_Volume_Dataframe.reset_index()

    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        self.Query_Result_as_Array_of_Dictionaries = self.Monthly_Volume_Query()


    def Create_Y_Axis_Values(self):

        #Important Exact_Number_of_Ticks needs to be exactly 8
        #TODO Need to find a way to render graph correcly with a different number of ticks
        Exact_Number_of_Ticks = 8

        Maximum_Volume = self.Converted_X_Array.max()
        Maximum_Volume = numpy.round(math.ceil(Maximum_Volume / 50)) * 50

        #Note Y axis needs to have exactly 8 ticks
        #Note Divide by 8 to get a number then round it to nearest 50th or something
        #Note Then multiply the rounded number by 8 for the new Maximum_Volume
        Divisble = Maximum_Volume / Exact_Number_of_Ticks
        Increment = int(round(float(Divisble) / 50) * 50)
        Maximum_Volume = Increment * Exact_Number_of_Ticks

        #TODO Need to look at the range for the y axis
        #Note Minimum will always be 0
        Y_Axis = numpy.arange(0, Maximum_Volume, Increment).tolist()

        print(Maximum_Volume, self.NFT, Y_Axis)

        return Y_Axis

        #TODO Delete this return statement
        #Note Why does numpy.arange(0, 800, 100).tolist() and numpy.arange(0, 1600, 200).tolist() work but no other inputs work
        #Note numpy.arange(0, 3200, 400).tolist() also works
        #Note If you keep multipling by 2 it seems to work. 50*2 = 100, 100*2 = 200, 200*2 = 400
        #Note numpy.arange(0, 1200, 150).tolist() doesn't work. Can rule out multiples of 50 working
        #Note So if the max number is divisble by the increment and it's a whole number it works
        #Example numpy.arange(0, 3200, 400).tolist() has a max of 2800. 2800 / 400 is 7, which is a whole number
        #Example This doesn't work numpy.arange(0, 1200, 150).tolist() has a max of 1100. 1100 / 150 is 7.33, which is a whole number
        # print(numpy.arange(0, 1200, 150).tolist())
        #TODO Delete notes. Seems lilke the nice() function was fucking with the axis
        # return numpy.arange(0, 600, 75).tolist()
    
    def Change_Columns_Name(self):

        #Note Removes "column name", "Weekday Nnumber" and sets it to none
        self.Monthy_Volume_Dataframe.columns.name = None

        self.Monthy_Volume_Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(self.Monthy_Volume_Dataframe, [self.Month_Year_String])

        self.List_of_Months = self.Monthy_Volume_Dataframe[self.Month_Year_String].values.tolist()

        Combined_Arrays = zip(self.Monthy_Volume_Dataframe.columns[1:len(self.Names_of_Weekday) + 1], self.Names_of_Weekday)
        Rename_Columns = dict(Combined_Arrays)
        self.Monthy_Volume_Dataframe.rename(columns=Rename_Columns, inplace=True)
    
    def Use_Xarray_for_Coordinates_Data(self):

        Non_Cumulative_ETH = self.Monthy_Volume_Dataframe.iloc[:, 1:8].values.tolist()

        Cumulative_ETH = self.Monthy_Volume_Dataframe[self.Names_of_Weekday].cumsum(axis="columns").values.tolist()

        Unstack = numpy.dstack((Non_Cumulative_ETH, Cumulative_ETH))

        self.Converted_X_Array = xarray.DataArray(
                                                Unstack, 
                                                name=self.ETH_String, 
                                                dims=[self.Month_Year_String, "Weekday", "ETH Columns"], 
                                                coords=[self.List_of_Months, self.Names_of_Weekday, self.ETH_Columns]
                                            )
    def Format_Data_into_Dictionary_for_Coordinates(self):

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
    
    def Creating_Data_for_Graph(self):

        Monthly_Volume_Data_to_Create_Graph =   {
                                                    self.X_Axis_Key: {self.Month_Year_String: self.List_of_Months},

                                                    #Note Reversing array because d3 renders top to bottom
                                                    #Note The last element in the array will be at the top of the y axis
                                                    #Note The first element in the array will be at the bottom of the y axis
                                                    self.Y_Axis_Key: {self.ETH_String: self.Create_Y_Axis_Values()[::-1]}
                                                }

        Monthly_Volume_Data_to_Create_Graph["Data to Create Coordinates"] = self.Format_Data_into_Dictionary_for_Coordinates()

        return Monthly_Volume_Data_to_Create_Graph

