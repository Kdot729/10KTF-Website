import os, psycopg2
import psycopg2.extras
from dotenv import load_dotenv
import pandas as panda
from sqlalchemy import create_engine
from sqlalchemy.engine import URL

panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)

#Note Load environment variables from .env.
load_dotenv()

def Transactions_Query(Stockroom_Item):

    Database_URL = URL.create("postgresql+psycopg2", username=os.getenv("user"), password=os.getenv("password"), host=os.getenv("host"), port=os.getenv("port"), database=os.getenv("Database_Name"))

    Alchemy_Engine = create_engine(Database_URL)

    Database_Connection = Alchemy_Engine.connect()

                    # COUNT(Seller),
                    # COUNT(Buyer)
    # SQL_Command = (f"""SELECT
    #                 COUNT(Seller) as "Total Sells",
    #                 COUNT(Seller) as "Total Buys"
    #                 FROM (SELECT Seller from {Stockroom_Item}
    #                 UNION
    #                 SELECT Buyer from {Stockroom_Item}
    #                 GROUP by Seller, Buyer)
    #                 ;""")

    #Note Get all unique address from "Seller" and "Buyer"
    SQL_Command = (f"""SELECT
                    Seller from {Stockroom_Item}
                    UNION
                    SELECT Buyer from {Stockroom_Item}
                    ;""")

    Transactions_Dataframe = panda.read_sql(SQL_Command, Database_Connection)
    print(Transactions_Dataframe)

#     select TO_CHAR(date_trunc('month', "month"), 'YYYY-MM')
#        , count(usera) AS monthly_users
# from (select matcher as usera, date_trunc('month', "date_c") AS month 
#       from match 
#       union
#       select partner as usera, date_trunc('month', "date_c") AS month
#       from match
#       group by usera, month) as derived
# GROUP BY  month;
