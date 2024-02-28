from ..superclass import Query
import pandas as panda
import numpy, xarray, math, copy


panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

class Monthly_Volume(Query):
    
    X_Axis_Key = "Month Year"
    Y_Axis_Key = "ETH"
    ETH_Columns = ["Non Cumulative ETH", "Cumulative ETH"]
    Day_of_Week_Number = "Day of Week Number"
    Skip_Key = [X_Axis_Key]

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Retrieve_Query_Statement(self):

        Subquery_Name = "Subquery"
        Filter_SQL = self.Filter_Bundle_Transactions()

        self.Query_Statement = f"""SELECT
                    To_Char("{self.Timestamp_PSQL_Column}", 'Mon-YY') as "{self.X_Axis_Key}",
                    To_Char("{self.Timestamp_PSQL_Column}", 'ID') AS "{self.Day_of_Week_Number}",
                    ROUND(SUM("{self.ETH_PSQL_Column}")::numeric, 2) as "{self.Y_Axis_Key}"
                    FROM "{self.Table_Name}"
                    WHERE "{self.ETH_PSQL_Column}" != 0
                    AND 
                    "{self.Transaction_Hash_PSQL_Column}" NOT IN
                    (
                        SELECT "{Subquery_Name}"."{self.Transaction_Hash_PSQL_Column}" FROM
                        (
                            {Filter_SQL}
                        ) as "{Subquery_Name}"
                            GROUP BY "{Subquery_Name}"."{self.Transaction_Hash_PSQL_Column}"
                            HAVING SUM("{Subquery_Name}".count) > 1
                    )
                    GROUP BY "{self.X_Axis_Key}", "{self.Day_of_Week_Number}"; """

    def Create_X_Axis_Values(self):
        return self.List_of_Months
    
    def Calculate_Spread_Between_Axis_Values(self, Exact_Number_of_Ticks):

        Maximum_Volume = self.Converted_X_Array.max()
        Maximum_Volume_to_Nearest_50 = numpy.round(math.ceil(Maximum_Volume / 50)) * 50

        #Note Divide by 8 to get a number then round it to nearest 50th or something
        #Note Then multiply the rounded number by 8 for the new Maximum_Volume
        Divisble = Maximum_Volume_to_Nearest_50 / Exact_Number_of_Ticks
        return int(round(float(Divisble) / 50) * 50)

    def Pivot_Table(self):

        self.Dataframe = panda.pivot_table(self.Dataframe,
                                                    values=[self.Y_Axis_Key],                          
                                                    index=[self.X_Axis_Key],
                                                    columns=[self.Day_of_Week_Number], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        
        #Note "droplevel()" removes "Day of Week Sum of Month"
        self.Dataframe.columns = self.Dataframe.columns.droplevel(0)

        self.Dataframe = self.Dataframe.reset_index()
    
    def Change_Columns_Name(self):

        #Note Removes the column name, "Day of Week Number" and sets it to none
        self.Dataframe.columns.name = None

        self.Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(self.Dataframe, [self.X_Axis_Key])

        self.List_of_Months = self.Dataframe[self.X_Axis_Key].values.tolist()

        Combined_Arrays = zip(self.Dataframe.columns[1:len(self.Day_of_Week_Name) + 1], self.Day_of_Week_Name)
        Rename_Columns = dict(Combined_Arrays)
        self.Dataframe.rename(columns=Rename_Columns, inplace=True)
    
    def Use_Xarray_for_Coordinates_Data(self):

        Non_Cumulative_ETH = self.Dataframe.iloc[:, 1:8].values.tolist()

        Cumulative_ETH = self.Dataframe[self.Day_of_Week_Name].cumsum(axis="columns").values.tolist()

        Unstack = numpy.dstack((Non_Cumulative_ETH, Cumulative_ETH))

        self.Converted_X_Array = xarray.DataArray(
                                                Unstack, 
                                                name=self.Y_Axis_Key, 
                                                dims=[self.X_Axis_Key, "Day of Week", "ETH Columns"], 
                                                coords=[self.List_of_Months, self.Day_of_Week_Name, self.ETH_Columns]
                                            )

    def Create_Sequential_Values(self):
        #Note Using a deepcopy, just in case
        self.Ordinal_Domain = copy.deepcopy(self.Day_of_Week_Name)

    def Format_Data_for_Frontend(self):
        self.Pivot_Table()
        self.Change_Columns_Name()
        self.Use_Xarray_for_Coordinates_Data()
        self.Create_Sequential_Values()
        self.Frontend_Data = self.Creating_Data_for_Graph() 
    

