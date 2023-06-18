import datetime
import pandas as panda
panda.set_option('display.max_rows', None)
panda.set_option('display.max_columns', None)
panda.set_option('display.width', None)
panda.set_option('display.max_colwidth', None)



#Organization Sunburst Charts----------------------------------------------
def create_sunburst_Dataframe(Dataframe):

    #! Might be a problem later
    #Note Ignoring the warning. Maybe solve later
    panda.set_option('mode.chained_assignment', None)   
    for i in range(0, len(Dataframe)):
            Dataframe["Date"].iloc[i] = Dataframe["Date"].iloc[i][:10]      

    #Note Group by "Date" then sum their "ETH"
    Dataframe = Dataframe.groupby("Date").sum('ETH')

    #Note Make "Date" a column
    Dataframe = Dataframe.reset_index(level=0)

    weekday_number_list = []
    month_number_list = []
    year_list = []
    year_and_month_list = []
    for i in range(0, len(Dataframe)):
            split_date = Dataframe["Date"][i][:10]

            #Note Get full weekday name 
            day_of_week_number = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%w')

            #Note day_of_week_number is actually a string so were checking a string
            #Note Sunday is default "0" so we make it a "7"
            if day_of_week_number == "0":
                    day_of_week_number = "7"

            #Note Get abbreviated month name
            month_number = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%m')

            #Note Get full year
            year = datetime.datetime.strptime(split_date, '%Y-%m-%d').strftime('%Y')

            weekday_number_list.append(day_of_week_number)
            month_number_list.append(month_number)
            year_list.append(year)
            year_and_month_list.append(f"{year}-{month_number}" )

    Dataframe.insert(2, "Year", year_list, True)
    Dataframe.insert(3, "Month Number", month_number_list, True)
    Dataframe.insert(4, "Weekday Number", weekday_number_list, True)
    Dataframe.insert(5, "Month Year", year_and_month_list, True)

    Dataframe_year = Dataframe.groupby("Year").sum("ETH").reset_index()

    #Note Group by "Month Year", then sum "ETH", then reset index
    Dataframe_month_year = Dataframe.groupby("Month Year").sum("ETH").reset_index()

    graph_Dataframe = panda.Dataframe(columns=['id', 'parent', 'value'])

    for index, row in Dataframe_year.iterrows():
        graph_Dataframe.loc[len(graph_Dataframe.index)] = [row["Year"], "Total" ,row["ETH"]]



    for index, row in Dataframe_month_year.iterrows():
        graph_Dataframe.loc[len(graph_Dataframe.index)] = [row["Month Year"], row["Month Year"][:4] ,row["ETH"]]


    for index, row in Dataframe.iterrows():
        graph_Dataframe.loc[len(graph_Dataframe.index)] = [row["Date"], row["Date"][:7] ,row["ETH"]]


    # print(graph_Dataframe['id'])

    override_text = []

    substring_checker = "0"

    for index in graph_Dataframe['id']:


            #Note If len 4 then it's the year
            if index == "Total":
                value == "Total"
            elif len(index) == 4:
                value = index

            #Note If len 7 then it's the year and month
            elif len(index) == 7:
                month = datetime.datetime.strptime(index, '%Y-%m').strftime('%b')
                value = month

            elif len(index) == 10:
                nth_day = datetime.datetime.strptime(index, '%Y-%m-%d').strftime('%d')
                #Note Check to see if "0" is in the string
                if substring_checker in nth_day:
                        #Note Remove the zero from the string
                        nth_day = nth_day.replace('0', '')
                value = f"{nth_day}th "

            override_text.append(value)

    #Note Created a new column to be the text
    graph_Dataframe["Text"] = override_text

    return graph_Dataframe
#Organization Sunburst Charts----------------------------------------------




         
def filter_columns_Dataframe(specificity, Dataframe, type_column_name):
        if specificity == "basic":
                Dataframe = Dataframe.filter(["Date", "Hash", "ETH", type_column_name])
                Dataframe = Dataframe[(Dataframe[list(Dataframe.columns)] != 0).all(axis=1)]
        elif specificity == "count transactions":
                if type_column_name != "Total":
                        Dataframe = Dataframe.filter(["Address", type_column_name])
                        Dataframe = Dataframe[(Dataframe[list(Dataframe.columns)] != 0).all(axis=1)]
        return Dataframe
