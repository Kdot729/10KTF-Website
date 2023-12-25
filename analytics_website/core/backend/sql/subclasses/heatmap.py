from ..superclass import Query
import pandas as panda, numpy


class Heatmap(Query):

    X_Axis_Key = "Month Year"
    Y_Axis_Key = "Weekday Name"

    Numbered_Day = "Numbered Day"

    
    #TODO Probably need to fix the ordinal values
    Ordinal_Domain = [1, 2, 3, 4, 5, 6, 7]
    # Ordinal_Domain = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    Ordinal_Range = ["#12F4E8", "#12E5F4", "#12C0F4", "#129DF4", "#127FF4", "#1269F4", "#1258F4"]
    
    def __init__(self, NFT): 
        super().__init__(NFT)


    def Retrieve_Query_Statement(self):

        #Note Using variables because we're less likely to mistype the query
        Calendar_Day = "Calendar Day"
        Monthly_Day_of_Week_Sum = "Monthly Day of Week Sum"
        Daily_Sum = "Daily Sum"
        Daily_Total_Sum = "Daily Total Sum"
        Date = "Date"
        All_Dates = "All Dates"

        self.Query_Statement = (f"""SELECT
                To_Char("{Monthly_Day_of_Week_Sum}"."{Date}", 'Mon-YY') as "{self.X_Axis_Key}",
                To_Char("{Monthly_Day_of_Week_Sum}"."{Date}", 'Dy') AS "{self.Y_Axis_Key}",
                To_Char("{Monthly_Day_of_Week_Sum}"."{Date}", 'ID') AS "{self.Numbered_Day}",
                COALESCE(SUM("{Monthly_Day_of_Week_Sum}"."{Daily_Total_Sum}"), 0)::float as "Weekday Total ETH"
                    FROM
                        (
                        SELECT 
                        COALESCE("{All_Dates}"."{Calendar_Day}", "{Daily_Sum}"."{Date}") as "{Date}",
                        ROUND("{All_Dates}"."Placeholder ETH" + "{Daily_Sum}"."ETH"::numeric, 2) as "{Daily_Total_Sum}"
                        FROM
                        (SELECT 
                            date::DATE as "{Date}",
                            SUM(eth) as "ETH"
                            FROM {self.NFT}
                            GROUP BY "{Date}") as "{Daily_Sum}"
                        FULL OUTER JOIN
                            (SELECT generate_series('2021-10-08', CURRENT_DATE, '1 day')::DATE AS "{Calendar_Day}", 
                            0::int as "Placeholder ETH") as "{All_Dates}"
                        ON "{Daily_Sum}"."{Date}" = "{All_Dates}"."{Calendar_Day}"
                        ) as "{Monthly_Day_of_Week_Sum}"
                GROUP BY "{self.X_Axis_Key}", "{self.Y_Axis_Key}", "{self.Numbered_Day}"
                ORDER BY "{self.X_Axis_Key}" DESC
                ;""")

    def Create_X_Axis_Values(self):
        return self.Dataframe[self.X_Axis_Key].drop_duplicates()
    
    #TODO Need to change function name
    def Create_Linear_Y_Axis_Values(self):

        #TODO Might need to pass 2 list for Y axis
        #TODO One for the linear scale and one is used for the text
        return numpy.arange(1, 8, 1)
        # return self.Dataframe[self.Y_Axis_Key].drop_duplicates()
    
    def Calculate_Incrementor(self):
        pass

    def Format_Data_for_Frontend(self):
        self.Sort_Columns_Values()
        self.Frontend_Data = self.Creating_Data_for_Graph() 


    def Sort_Columns_Values(self):
        #Note Remove the spaces in the column because the SQL gives us spaces for some reason
        self.Dataframe[self.Y_Axis_Key] = self.Dataframe[self.Y_Axis_Key].str.strip()

        Columns_to_Sort = [self.X_Axis_Key, self.Numbered_Day]
        self.Dataframe = panda.pivot_table(self.Dataframe,
                                                    values=["Weekday Total ETH"],                          
                                                    index=[self.X_Axis_Key],
                                                    columns=[self.Numbered_Day], 

                                                    #Note If a weekday didn't have any volumne use a zero
                                                    fill_value=0)
        
        #Note "droplevel()" removes "Day of Week Sum of Month"
        self.Dataframe.columns = self.Dataframe.columns.droplevel(0)

        self.Dataframe = self.Dataframe.reset_index()

        # #Note Removes "column name", "Numbered Day" and sets it to none
        self.Dataframe.columns.name = None
        self.Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(self.Dataframe, [self.X_Axis_Key])
        print(self.Dataframe)
        # print(self.Dataframe["Month Year"])
        #Note Need the "Numbered_Day" since we changed the y axis to be linear
        # self.Dataframe =  self.Dataframe.drop([self.Numbered_Day], axis="columns")

    def Format_Data_for_Coordinates(self):
        # pass
        # self.Dataframe = panda.pivot_table(self.Dataframe,
        #                                             values=["Weekday Total ETH"],                          
        #                                             index=[self.X_Axis_Key],
        #                                             columns=[self.Numbered_Day], 

        #                                             #Note If a weekday didn't have any volumne use a zero
        #                                             fill_value=0)
        
        # #Note "droplevel()" removes "Day of Week Sum of Month"
        # self.Dataframe.columns = self.Dataframe.columns.droplevel(0)

        # self.Dataframe = self.Dataframe.reset_index()

        # #Note Removes "column name", "Numbered Day" and sets it to none
        # self.Dataframe.columns.name = None
        # # print("Heatmap",self.Dataframe["Month Year"])

        # #TODO BEcause we call sort acscending in Sort_Columns_Values, it causing a error here
        # self.Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(self.Dataframe, [self.X_Axis_Key])
        # # print(self.Dataframe)
        return self.Dataframe.to_dict(orient='records')

