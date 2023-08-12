from ..superclass import Query
import pandas as panda


class Heatmap(Query):

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):

        self.Hold_Query = (f"""SELECT
                To_Char("Monthly Day of Week Sum"."Date", 'Mon-YY') as "Month Year",
                To_Char("Monthly Day of Week Sum"."Date", 'Dy') AS "Name of Day",
                To_Char("Monthly Day of Week Sum"."Date", 'ID') AS "Numbered Day",
                COALESCE(SUM("Monthly Day of Week Sum"."Daily Total Sum"), 0)::float as "Day of Week Total ETH"
                    FROM
                        (
                        SELECT 
                        COALESCE("All Dates"."Calendar Day", "Daily Sum"."Date") as "Date",
                        ROUND("All Dates"."Placeholder ETH" + "Daily Sum"."ETH"::numeric, 2) as "Daily Total Sum"
                        FROM
                        (SELECT 
                            date::DATE as "Date",
                            SUM(eth) as "ETH"
                            FROM {self.NFT}
                            GROUP BY "Date") as "Daily Sum"
                        FULL OUTER JOIN
                            (SELECT generate_series('2021-10-08', CURRENT_DATE, '1 day')::DATE AS "Calendar Day", 
                            0::int as "Placeholder ETH") as "All Dates"
                        ON "Daily Sum"."Date" = "All Dates"."Calendar Day"
                        ) as "Monthly Day of Week Sum"
                GROUP BY "Month Year", "Name of Day", "Numbered Day"
                ORDER BY "Month Year" DESC
                ;""")

    def Heatmap_Query(self):
        Database_Connection = self.Alchemy_Engine.connect()
        Heatmap_Dataframe = panda.read_sql(self.Hold_Query, Database_Connection)

        #Note Remove the spaces in the column because the SQL gives us spaces for some reason
        Heatmap_Dataframe["Name of Day"] = Heatmap_Dataframe["Name of Day"].str.strip()
        Heatmap_Dataframe = self.Sort_Dataframe_by_Acscending_Month_Year(Heatmap_Dataframe, ["Month Year", "Numbered Day"])

        # Heatmap_Dataframe = Heatmap_Dataframe.sort_values(by="Numbered Day")
        print(Heatmap_Dataframe)
        # Heatmap_Dataframe = Heatmap_Dataframe.drop(["Numbered Day"], axis="columns")

        return Heatmap_Dataframe.to_dict(orient='records')

    def Convert_Query_Result_as_Array_of_Dictionaries(self):
        self.Query_Result_as_Array_of_Dictionaries = self.Heatmap_Query()

    # def Sort_Dataframe_by_Acscending_Month_Year(self, Dataframe):
    #     try:
    #         #Note Convert "Month Year" column to "datetime"
    #         Dataframe["Month Year"] = panda.to_datetime(Dataframe["Month Year"], format="%b-%y")

    #         #Note Sort the "Month Year" column by ascending year
    #         Dataframe = Dataframe.sort_values(by=["Month Year", "Numbered Day"])

    #         #Note Convert the "Month Year" column back to a string. Get rid of the day. "dt.strftime" is the function
    #         Dataframe["Month Year"] = Dataframe["Month Year"].dt.strftime("%b-%Y")
    #         return Dataframe

    #     except:
    #         print("Column 'Month Year' doesn't exist in Dataframe")