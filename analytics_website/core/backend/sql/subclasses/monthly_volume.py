from ..superclass import Query
import pandas as panda
import numpy, xarray, math


panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

class Monthly_Volume(Query):
    
    Month_Year_Column_Name = "Month Year"
    ETH_Column_Name = "ETH"
    ETH_Columns = ["Non Cumulative ETH", "Cumulative ETH"]

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):

        self.Hold_Query = (f"""SELECT
                    To_Char(date, 'Mon-YY') as "Month Year",
                    To_Char(date, 'ID') AS "Weekday Number",
                    ROUND(SUM(ETH)::numeric, 2) as "Day of Week Sum of Month"
                    FROM {self.NFT}
                    GROUP BY "Month Year", "Weekday Number"
                    ;""")
    
    #TODO Split the function. A function to pivot the table. A function to rename the columns
    #TODO Nest the dictionary with the Axis title. Example, X_Axis: {Month_Year: Data}
    def Monthly_Volume_Query(self):

        Database_Connection = self.Alchemy_Engine.connect()
        self.Monthy_Volume_Dataframe = panda.read_sql(self.Hold_Query, Database_Connection)

        self.Monthy_Volume_Dataframe = self.Pivot_Table()

        self.Change_Columns_Name()

        self.Use_Xarray_for_Coordinates_Data()

        # Monthly_Volume_Data_to_Create_Graph =   {
        #                                             "X Axis": {self.Month_Year_Column_Name: self.List_of_Months},
        #                                             "Y Axis": {self.ETH_Column_Name: self.Create_Axis_Values()}
        #                                         }

        # Monthly_Volume_Data_to_Create_Graph["Data to Create Coordinates"] = self.Format_Data_into_Dictionary_for_Coordinates()
        return self.Creating_Data_for_Graph()

    def Pivot_Table(self):

        self.Monthy_Volume_Dataframe = panda.pivot_table(self.Monthy_Volume_Dataframe,
                                                    values=["Day of Week Sum of Month"],                          
                                                    index=["Month Year"],
                                                    columns=["Weekday Number"], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        
        #Note "droplevel()" removes "Day of Week Sum of Month"
        self.Monthy_Volume_Dataframe.columns = self.Monthy_Volume_Dataframe.columns.droplevel(0)

        self.Monthy_Volume_Dataframe = self.Monthy_Volume_Dataframe.reset_index()

        return self.Monthy_Volume_Dataframe

    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        self.Query_Result_as_Array_of_Dictionaries = self.Monthly_Volume_Query()


    def Create_Axis_Values(self):

        Minimum_Volume = self.Converted_X_Array.min()
        Maximum_Volume = self.Converted_X_Array.max()

        Maximum_Volume = numpy.round(math.ceil(Maximum_Volume / 50)) * 50

        Y_Axis = numpy.arange(Minimum_Volume, Maximum_Volume + 50, 50).tolist()

        return Y_Axis
    
    def Change_Columns_Name(self):

        #Note Removes "column name", "Weekday Nnumber" and sets it to none
        self.Monthy_Volume_Dataframe.columns.name = None

        self.Monthy_Volume_Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(self.Monthy_Volume_Dataframe, [self.Month_Year_Column_Name])

        self.List_of_Months = self.Monthy_Volume_Dataframe[self.Month_Year_Column_Name].values.tolist()

        Rename_Columns = dict(zip(self.Monthy_Volume_Dataframe.columns[1:len(self.Names_of_Weekday) + 1], self.Names_of_Weekday))
        self.Monthy_Volume_Dataframe.rename(columns=Rename_Columns, inplace=True)
    
    def Use_Xarray_for_Coordinates_Data(self):

        Non_Cumulative_ETH = self.Monthy_Volume_Dataframe.iloc[:, 1:8].values.tolist()

        Cumulative_ETH = self.Monthy_Volume_Dataframe[self.Names_of_Weekday].cumsum(axis="columns").values.tolist()

        Unstack = numpy.dstack((Non_Cumulative_ETH, Cumulative_ETH))

        self.Converted_X_Array = xarray.DataArray(
                                                Unstack, 
                                                name=self.ETH_Column_Name, 
                                                dims=[self.Month_Year_Column_Name, "Weekdays", "ETH Columns"], 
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
                                                    "X Axis": {self.Month_Year_Column_Name: self.List_of_Months},
                                                    "Y Axis": {self.ETH_Column_Name: self.Create_Axis_Values()}
                                                }

        Monthly_Volume_Data_to_Create_Graph["Data to Create Coordinates"] = self.Format_Data_into_Dictionary_for_Coordinates()

        return Monthly_Volume_Data_to_Create_Graph

