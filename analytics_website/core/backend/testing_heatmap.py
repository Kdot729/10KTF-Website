import os, pandas as panda
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL
from dotenv import load_dotenv
#Note Load environment variables from .env.
load_dotenv()

panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

def Query_Test(Stockroom_Item):

    Database_URL = URL.create("postgresql+psycopg2", 
                                username=os.getenv("user"), 
                                password=os.getenv("password"), 
                                host=os.getenv("host"), port=os.getenv("port"), 
                                database=os.getenv("Database_Name"))

    Alchemy_Engine = create_engine(Database_URL)

    Database_Connection = Alchemy_Engine.connect()
    Testing = (f"""SELECT 
                date::DATE as "Date",
                SUM(eth) as "ETH"
                FROM {Stockroom_Item}
                GROUP BY "Date"
                ORDER BY "Date" DESC
                LIMIT 100
                ;""")

    # Table = (f"""SELECT 
    #          To_Char("All Dates"."Calendar Day", 'Mon-YY') as "Month Year",
    #          To_Char("All Dates"."Calendar Day", 'Day') AS "Name of Day",
    #          SUM("Placeholder ETH") as "Placeholder ETH"
    #          FROM
    #          (
    #          SELECT generate_series('2021-10-08', CURRENT_DATE, '1 day')::DATE AS "Calendar Day", 
    #          0::int as "Placeholder ETH"
    #          ) as "All Dates"
    #          GROUP BY "Month Year", "Name of Day"
    #          ORDER BY "Month Year" DESC
    #          LIMIT 10
    #          ;""")
    


    #! Dont' delete "Combined_Query"
    #TODO Use the function Sort_Dataframe_by_Acscending_Month_Year. 
    #TODO Just like monthly volume to sort it. 
    #TODO You need to pivot it anways so sort it in pandas
    Combined_Query = (f"""SELECT
                To_Char("Monthly Day of Week Sum"."Date", 'Mon-YY') as "Month Year",
                To_Char("Monthly Day of Week Sum"."Date", 'Day') AS "Name of Day",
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
                            FROM {Stockroom_Item}
                            GROUP BY "Date") as "Daily Sum"
                        FULL OUTER JOIN
                            (SELECT generate_series('2021-10-08', CURRENT_DATE, '1 day')::DATE AS "Calendar Day", 
                            0::int as "Placeholder ETH") as "All Dates"
                        ON "Daily Sum"."Date" = "All Dates"."Calendar Day"
                        ) as "Monthly Day of Week Sum"
                GROUP BY "Month Year", "Name of Day", "Numbered Day"
                ORDER BY "Month Year" DESC
                ;""")

    Heatmap_Dataframe = panda.read_sql(Combined_Query, Database_Connection)

    Heatmap_Dataframe = Sort_Dataframe_by_Acscending_Month_Year(Heatmap_Dataframe)


    Heatmap_Dataframe["Name of Day"] = Heatmap_Dataframe["Name of Day"].str.strip()

    # Heatmap_Dataframe["Name of Day"] = panda.to_datetime(Heatmap_Dataframe["Name of Day"], format="%A")
    # print(Heatmap_Dataframe["Name of Day"])
    # Heatmap_Dataframe = Heatmap_Dataframe.sort_values(by='Name of Day')
    print(Heatmap_Dataframe)


def Sort_Dataframe_by_Acscending_Month_Year(Dataframe):
    try:
        #Note Convert "Month Year" column to "datetime"
        Dataframe["Month Year"] = panda.to_datetime(Dataframe["Month Year"], format="%b-%y")
        
        #Note Sort the "Month Year" column by ascending year
        Dataframe = Dataframe.sort_values(by=['Month Year', "Numbered Day"])

        #Note Convert the "Month Year" column back to a string. Get rid of the day. "dt.strftime" is the function
        Dataframe["Month Year"] = Dataframe["Month Year"].dt.strftime('%b-%Y')



        return Dataframe
        # return Dataframe.to_dict(orient='records')

    except:
        print("Column 'Month Year' doesn't exist in Dataframe")
