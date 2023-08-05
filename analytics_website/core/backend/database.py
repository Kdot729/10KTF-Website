import os, psycopg2
import psycopg2.extras
from dotenv import load_dotenv
import pandas as panda
from sqlalchemy import create_engine
from sqlalchemy.engine import URL

#Note Load environment variables from .env.
load_dotenv()

def Query(Stockroom_Item):


    Database_URL = URL.create("postgresql+psycopg2", username=os.getenv("user"), password=os.getenv("password"), host=os.getenv("Alchemy_Host"), port=os.getenv("port"), database=os.getenv("Database_Name"))

    Alchemy_Engine = create_engine(Database_URL)
    # #! Testing Manipulating creating data for monthly volume
    # # Database_Connection = psycopg2.connect(host=os.getenv("host"),
    # #                                     dbname=os.getenv("Database_Name"),
    # #                                     user=os.getenv("user"),
    # #                                     password=os.getenv("password"),
    # #                                     port=os.getenv("port"))

    Database_Connection = Alchemy_Engine.connect()
    # # cursor = Database_Connection.cursor()


    # #Note Uncomment SQL_Command_3
    SQL_Command_3 = (f"""SELECT
                    To_Char(date, 'YY')::integer AS Year, 
                    To_Char(date, 'Mon') AS Month,
                    To_Char(date, 'MM')::integer AS Number_Month,
                    To_Char(date, 'Day') AS Name_Day,
                    To_Char(date, 'D')::integer AS Day_of_week,
                    SUM(ETH) as Sum
                    FROM {Stockroom_Item}
                    GROUP BY Year, Month, Number_Month, Day_of_week, Name_Day
                    ORDER BY Year, Number_Month, Day_of_week 
                    ;""")

    # # cursor.execute(SQL_Command_3)

    Testing = panda.read_sql(SQL_Command_3, Database_Connection)
    print(Testing)
    # # dic_result = []

    # #TODO Need to group all the days in one dictionary with the "Month-Year"
    # # for row in cursor.fetchall():
    # #     Strip_Spaces_for_Day = row[3].strip()
    # #     # print(row[3].strip(), len(row[3].strip()))
    # #     data = {"Month-Year": f"{row[1]}-{row[0]}",
    # #                f"{Strip_Spaces_for_Day}": row[5]}



    # # print(dic_result)
    # Database_Connection.commit()
    # # cursor.close()
    # Database_Connection.close()

    #! Testing above