from ..superclass import Query

class Default_Scatter(Query):

    def __init__(self, NFT): 
        super().__init__(NFT)

    def Specific_Query(self):
        self.Hold_Query = (f"""SELECT 
                            date as "Date",
                            hash as "Hash",
                            eth as "ETH",
                            seller as "Seller",
                            buyer as "Buyer"
                            FROM {self.NFT};""")