from ..superclass import Query
import pandas as panda
import numpy as numpy
import xarray as xarray
import datetime as dt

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
        

    def Monthly_Volume_Query(self):

        Database_Connection = self.Alchemy_Engine.connect()
        Monthy_Volume_Dataframe = panda.read_sql(self.Hold_Query, Database_Connection)

        Monthy_Volume_Dataframe = panda.pivot_table(Monthy_Volume_Dataframe,
                                                    values=["Day of Week Sum of Month"],                          
                                                    index=["Month Year"],
                                                    columns=["Weekday Nnumber"], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        #Note "droplevel()" removes "Day of Week Sum of Month"
        Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.droplevel(0)

        Monthy_Volume_Dataframe = Monthy_Volume_Dataframe.reset_index()


        #Note Removes "column name", "Weekday Nnumber" and sets it to none
        Monthy_Volume_Dataframe.columns.name = None

        #Note Skip the first columns which is "Month Year". Then sum the "Week Days" for the new column 
        Monthy_Volume_Dataframe["Total Month Sum"] = Monthy_Volume_Dataframe.iloc[:, 1:].sum(axis="columns")

        #Note Remove the trailing and ending spaces in the column names. Spaces inbetween words aren't affected
        Monthy_Volume_Dataframe.columns = Monthy_Volume_Dataframe.columns.str.strip()

        List_of_Months = Monthy_Volume_Dataframe["Month Year"].values.tolist()

        #TODO Name the rows ETH and Cumulative ETH when creating the dataframe. Columns will be the weekday. Group will be the month-year
        #TODO Need to sort the columns to be Mon to Sun
        #! Testing Convert each row to list-------------------------------------------
        # Non_Cumulative_ETH = Monthy_Volume_Dataframe.iloc[:, 1:8].values.tolist()
        # print(Non_Cumulative_ETH)
        #! Testing Convert each row to list-------------------------------------------

        #! Testing Cumulative Sum in between------------------------------------------
        Column_Names_to_Sum = ["Friday", "Monday", "Saturday", "Sunday", "Thursday", "Tuesday", "Wednesday"]

        Names_of_Weekday = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
        # Cumulative_ETH = Monthy_Volume_Dataframe[Column_Names_to_Sum].cumsum(axis="columns").values.tolist()

        #! Testing Cumulative Sum in between------------------------------------------

        ETH_Columns = ["Non Cumulative","Cumulative"]
        
        # Unstack = numpy.dstack((Non_Cumulative_ETH, Cumulative_ETH))

        # Xarray_Dataframe = xarray.DataArray(Unstack, name="Values", dims=["Month-Year", "Weekdays", "ETH Columns"], 
        #                         coords=[List_of_Months, Column_Names_to_Sum, ETH_Columns]).to_dataframe()
        
        # print(self.Sort_Dataframe_by_Acscending_Month_Year(Monthy_Volume_Dataframe, ["Month Year"]))


        # print(self.Sort_Dataframe_by_Acscending_Month_Year(Monthy_Volume_Dataframe, ["Month Year"]))

        Testing = self.Sort_Dataframe_by_Acscending_Month_Year(Monthy_Volume_Dataframe, ["Month Year"])
        # columns=dict(zip(Testing.columns[1:7], Column_Names_to_Sum))

        Testing.rename(columns=dict(zip(Testing.columns[1:8], Names_of_Weekday)) ,inplace=True)
        print(Testing)
        
        # print(Testing)
        return self.Sort_Dataframe_by_Acscending_Month_Year(Monthy_Volume_Dataframe, ["Month Year"]).to_dict(orient='records')



    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        self.Query_Result_as_Array_of_Dictionaries = self.Monthly_Volume_Query()