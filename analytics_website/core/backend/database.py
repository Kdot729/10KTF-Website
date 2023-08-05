import os, psycopg2
from dotenv import load_dotenv

#Note Load environment variables from .env.
load_dotenv()

def Query(Stockroom_Item):

    #! Testing Manipulating creating data for monthly volume
    Database_Connection = psycopg2.connect(host=os.getenv("host"),
                                        dbname=os.getenv("Database_Name"),
                                        user=os.getenv("user"),
                                        password=os.getenv("password"),
                                        port=os.getenv("port"))

    cursor = Database_Connection.cursor()


    #Note Command works
    SQL_Command = (f"""SELECT date_trunc('month', date) AS Month_Year, SUM(ETH) as Monthly_Sum
                    FROM {Stockroom_Item} GROUP BY Month_Year ORDER BY Month_Year ASC;""")

    # cursor.execute(SQL_Command)

    # for row in cursor.fetchall():
    #     print(row)

    # SQL_Command_2 = (f"""SELECT date::timestamp::date, hash, eth, seller, buyer
    #                 FROM {Stockroom_Item};""")

                    # To_Char(date, 'DD') AS Number_Day
    #Note Uncomment SQL_Command_3
    SQL_Command_3 = (f"""SELECT
                    To_Char(date, 'YY') AS Year, 
                    To_Char(date, 'Mon') AS Month,
                    To_Char(date, 'MM') AS Number_Month,
                    To_Char(date, 'Day') AS Name_Day,
                    To_Char(date, 'D') AS Day_of_week,
                    SUM(ETH)
                    FROM {Stockroom_Item}
                    WHERE To_Char(date, 'YY') = '22'
                    GROUP BY Year, Month, Number_Month, Day_of_week, Name_Day
                    ORDER BY Year, Number_Month DESC, Day_of_week 
                    LIMIT 10
                    ;""")

    cursor.execute(SQL_Command_3)

    for row in cursor.fetchall():
        print(row)

    Database_Connection.commit()
    cursor.close()
    Database_Connection.close()

    #! Testing above