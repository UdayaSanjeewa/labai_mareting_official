export interface Product {
  id: number;
  name: string;
  description: string;
  image: string[];
  sold: number;
  ingredients: string;
  medicalValues: string;
  rating: number;
  category: string;
  packs: Pack[];
}

export interface Pack {
  size: number; // for example, 100g, 250g, etc.
  price: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Chilli Powder",
    description: "Wijaya Chilli Powder is manufactured using premium quality dried chilli under the strict hygienic conditions. The products are packed in specially designed laminated pouches to preserve their freshness, flavor and to enhance the shelf life.",
    image: [
      "/productsImages/spices/chiliPowder.jpg"
    ],
    sold: 4,
    ingredients: "100% Ground Dried Chillies",
    medicalValues: "Chilies are excellent source of Vitamin, A, B, C and E with minerals like molybdenum, manganese, folate, potassium, thiamin, and copper. Chilies stimulate the appetite, help to clear the lungs, stimulate digestive system, act as a powerful antioxidant and reduce the risk of heart attacks.",
    rating: 4.5,
    category: "spicesGrains",
    packs: [
      { size: 100, price: 140 },
      { size: 250, price: 350 },
      { size: 500, price: 590 },
      { size: 1000, price: 1180 }
    ]
  },
  {
    id: 2,
    name: "Chilli Pieces",
    description: "Wijaya chilli Pieces is manufactured using premium quality dried chilli under the strict hygienic conditions. The products are packed in specially designed laminated pouches to preserve their freshness, flavor and to enhance the shelf life.",
    image: ["/productsImages/spices/chiliPieces.jpg"],
    sold: 12,
    ingredients: "100% Ground Dried Chillies (capsicum annuum)",
    medicalValues: "Chilli effects on the good digestive system, relief from symptoms of colds, sore throats and fevers, circulation, especially for cold hands and feet, and as a hangover remedy. chilli can act as a heart stimulant which regulates blood flow and strengthens the arteries, possibly reducing heart attacks.",
    rating: 4.8,
    category: "spicesGrains",
    packs: [
      { size: 100, price: 140 },
      { size: 250, price: 350 },
      { size: 500, price: 590 },
    ]
  },
  {
    id: 3,
    name: "Turmeric Powder",
    description: "Produced using high quality tubers of the plant Curcuma longa. Grinding is carried out in a mill, specially designed for the grinding of turmeric tubers, under strict hygienic conditions. The product is hygienically packed in laminated pouches to preserve its freshness for a long period.",
    image: ["/productsImages/spices/TurmericPowder.jpg"],
    sold: 7,
    ingredients: "100% ground tubers of Curcuma longa",
    medicalValues: "Turmeric act as an anti-inflammatory agent to treat flatulence, jaundice, menstrual difficulties, bloody urine, hemorrhage, toothache, bruises, chest pain, and colic. Also itandmursquo;s a good antibacterial agent and prevents you from colon cancers.",
    rating: 4.2,
    category: "spicesGrains",
    packs: [
      { size: 25, price: 155 },
      { size: 50, price: 300 },
      { size: 100, price: 600 },
      { size: 250, price: 1500 }
    ]
  },
  {
    id: 4,
    name: "Pepper Powder",
    description: "Wijaya Pepper Powder is manufactured using grade 1 pepper seeds produced in Kandy & Matale Districts to offer best quality product to our valued customers. Pepper seeds are thoroughly examined for fungal infestation and other impurities before grinding. Wijaya Pepper Powder is packed in laminated pouches to protect its freshness for a long period.",
    image: ["/productsImages/spices/PepperPowder.jpg"],
    sold: 13,
    ingredients: "100% Ground seeds of Piper Nigrum",
    medicalValues: "Black pepper contains antibiotic properties and improves overall digestion by reducing gas, diarrhea, constipation and colic. And pepper helps fight tooth decay and provides relief from toothache. Also black pepper is a powerful antioxidant.",
    rating: 4.0,
    category: "spicesGrains",
    packs: [
      { size: 25, price: 130 },
      { size: 50, price: 250 },
      { size: 100, price: 500 },
      { size: 250, price: 1250 }
    ]
  },
  {
    id: 5,
    name: "Curry Powder",
    description: "Wijaya curry powders is produced using highest quality ingredients such as Coriander,Cumin seed and fennel seed as the major ingredients.These products are specially formulated to enhance the flavor of cooked meat, fish, vegetables etc. No added artificial flavor enhancers such as MSG. Ingredients are thoroughly cleaned prior to milling and the milling is carried out under strict hygienic conditions. Products are packed in specially designed laminated pouches to preserve their freshness, flavor, and to enhance the shelf life.", 
    image: ["/productsImages/spices/CurryPowder.jpg"],
    sold: 27,
    ingredients: "100% Ground Pure Natural Spices, Coriander – Coriandum Sotivum, Cumin Seed- Ciminum Cyminum, Fennel Seed- Foreniculum, Vulgsre p. Miller, Fenugreek- Trigonelle Foenum,, Graecum, Mustard- Sinapis Alba, Turmeric-Curcuma longa, Garlic- Allium Sativum, Cardamom-Electtaria Cardamomum, Cinnamon- Cinnamum Zeylanicum, Cloves-Engenia Caryophyllus, Curry leaves- Maraya Koenigii, Rampe-Padanus Latifolius",
    medicalValues: "Chilies are excellent source of Vitamin, A, B, C and E with minerals like molybdenum, manganese, folate, potassium, thiamin, and copper. Chilies stimulate the appetite, help to clear the lungs, stimulate digestive system, act as a powerful antioxidant and reduce the risk of heart attacks.",
    rating: 4.5,
    category: "spicesGrains",
    packs: [
      { size: 100, price: 180 },
      { size: 250, price: 450 },
      { size: 500, price: 825 },
      { size: 1000, price: 1180 }
    ]
  },
  {
    id: 6,
    name: "Jaffna Curry Powder",
    description: "Wijaya Jaffna curry powder is produced using highest quality ingredients such as Coriander,Cumin seed and fennel seed as the major ingredients.These products are specially formulated to enhance the flavor of cooked meat, fish, vegetables etc. No added artificial flavor contains such as MSG. Ingredients are thoroughly cleaned prior to milling and the milling is carried out under strict hygienic conditions.",
    image: ["/productsImages/spices/JaffnaCurryPowder.jpg"],
    sold: 19,
    ingredients: "100% Ground Pure Natural Spices, coriander-Coriandum Sotivum, Cummin seed-Ciminum Cyminum, Fennel seed-foreniculum Vulgsrep.Miller, fenugreek-Trigonelle Forenum- Graecum, Mustad-Sinapis Alba, Turmeric-Curcuma Longa, Garlic-Allium Sativum, Cardamon-Electtaria Cardamomum, Cinnamom-Cinnamum Zeylanicum, Cloves-Engenia Caryophyllus, Curry leaves-Maraya Koenigii, Rampe-Padanus Latifolius",
    medicalValues: "Jaffna Curry powder  consists of number of spices which are having high medicinal values. Coriander – Exhibits antimicrobial effects; acts as an antioxidant and good traditional treatment for type 2 diabetes. Cumin seed – Excellent source of Iron, thus lead to effective blood transportation and healthy immune system. Also contains anti-carcinogenic effect. Fennel seed –excellent digestive aid to relieve abdominal cramps, gas and bloating. And also acts as an antiviral, antifungal agent. Turmeric –contains an Anti-Inflammatory effect, acts as a cancer prevention agent, improves liver function and protects from cardiovascular diseases.",
    rating: 4.7,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 95 },
      { size: 100, price: 190 },
      { size: 500, price: 880 }
    ]
  },
  {
    id: 7,
    name: "Meat Curry Powder",
    description: "This is an extraordinary spice mix formulated to enhance the natural flavor of raw and processed meat. The processing conditions are carefully controlled to preserve its unique flavor.",
    image: ["/productsImages/spices/MeatCurryPowder.jpg"],
    sold: 35,
    ingredients: "Cilli – Capsicum annum, Pepper- Piper Nigrum, Coriander- Coriandum Sotivum, Cumin seed- Ciminum Cyminum, Fennel seed- Foreniculum Vulgsre p.Miller, Garlic- Allium Sativum, Cardamom- Electtaria Cardamomum, Cinnamon- Cinnamum Zeylanicum, Cloves-Engenia Caryophyllus, Curry leaves- Maraya Koenigii, Rampe-Padanus Latifolius, Lemmon Grass- Cymbopogon citrates, Cocunut",
    medicalValues: "Chilies are excellent source of Vitamin, A, B, C and E with minerals like molybdenum, manganese, folate, potassium, thiamin, and copper. Chilies stimulate the appetite, help to clear the lungs, stimulate digestive system, act as a powerful antioxidant and reduce the risk of heart attacks.",
    rating: 4.2,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 125 },
      { size: 100, price: 250 },
      { size: 250, price: 575 }
    ]
  },
  {
    id: 8,
    name: "Red Fish Curry Powder",
    description: "This is an ideal spices mix to cook raw fish according to Sri Lankan traditional style. Thoroughly cleaned, specially formulated, whole spice mixture is roasted and milled under close supervision to preserve its traditional taste. The products are hygienically packed in a laminated pouch to preserve its natural flavor and freshness for a long period.",
    image: ["/productsImages/spices/RedFishCurryPowder.jpg"],
    sold: 42,
    ingredients: "Chilli-capsicum annuum, Pepper-Piper Nigrum, Coriander- Coriandum Sotivum, Cumin seed- Ciminum Cyminum, Fennel Seed- Foreniculum Vulgsrep.Miller, Fenugreek- Trigonelle Foenum-Graecum, Mustard- Sinapis Alba, Turmeric-Curcuma longa, Garlic- Allium Sativum, Cardamom- Electtaria Cardamomum, Cinnamon- Cinnamum Zeylanicum, Cloves-Engenia Caryophyllus, Curry leaves- Maraya Koenigii, Rampe-Padanus Latifolius",
    medicalValues: "This is another special curry powder mixture which gives lots of health benefits as similar to the regular curry powder. But the availability of special garcinia paste (special Goraka paste) gives its characteristic properties as well as some more medicinal benefits than regular curry powder. Garcinia raises the brain neurotransmitters and thus leads to good functionality of Central Nervous System.",
    rating: 4.4,
    category: "spicesGrains",
    packs: [
      { size: 70, price: 135 }
    ]
  },
  {
    id: 9,
    name: "Roasted Chilli Powder",
    description: "Thoroughly cleaned fresh dried chilli pods are roasted in a modern electric roaster and milled under close supervision to preserve its flavor. Products is ideal to cook raw fish, meat and certain vegetable.",
    image: ["/productsImages/spices/RoastedChilliPowder.jpg"],
    sold: 21,
    ingredients: "Cleaned dried chilli (Capicum annuum) from new crop, Cumin seed- Ciminum Cyminum, Garlic-Allium Sativum, Cinnamon- Cinnamum Zeylanicum, Curry leaves- Maraya Koenigii, Rampe-Padanus Latifolius",
    medicalValues: "Chilies are excellent source of Vitamin, A, B, C and E with minerals like molybdenum, manganese, folate, potassium, thiamin, and copper. Chilies stimulate the appetite, help to clear the lungs, stimulate digestive system, act as a powerful antioxidant and reduce the risk of heart attacks.",
    rating: 4.6,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 125 },
      { size: 100, price: 250 },
      { size: 500, price: 1065 }
    ]
  },
  {
    id: 10,
    name: "Roasted  Curry Powder",
    description: "Wijaya Roasted Curry powders is produced using highest quality ingredients such as Coriander, Cumin seed and fennel seed as the major ingredients. These products are specially formulated to enhance the flavor of cooked meat, fish, vegetables etc. No added artificial flavor cantains such as MSG. Ingredients are thoroughly cleaned prior to milling and the milling is carried out under strict hygienic conditions. Products are packed in specially designed laminated pouches to preserve their freshness, flavor, and to enhance the shelf life.",
    image: ["/productsImages/spices/RoastedCurry.jpg"],
    sold: 16,
    ingredients: "100% Ground Pure Natural Spices, coriander-Coriandum Sotivum, Cumin seed-Ciminum Cyminum, Fennel seed-foreniculum Vulgsrep.Miller, fenugreek-Trigonelle Forenum- Graecum, Mustad-Sinapis Alba, Turmeric-Curcuma Longa, Garlic-Allium Sativum, Cardamom-Electtaria Cardamomum, Cinnamon-Cinnamum Zeylanicum, Cloves-Engenia Caryophyllus, Curry leaves-Maraya Koenigii, Rampe-Padanus Latifolius",
    medicalValues: "Curry powder consists of number of spices which are having high medicinal values. Coriander – Exhibits antimicrobial effects; acts as an antioxidant and good traditional treatment for type 2 diabetes. Cumin seed – Excellent source of Iron, thus leads to effective blood transportation and healthy immune system. Also contains anti-carcinogenic effect. Fennel seed –excellent digestive aid to relieve abdominal cramps, gas and bloating. And also acts as an antiviral, antifungal agent. Turmeric –contains Anti-Inflammatory effect, acts as a cancer prevention agent, improve liver function and protects from cardiovascular diseases.. etc",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 110 },
      { size: 100, price: 220 },
      { size: 250, price: 550 },
      { size: 500, price: 1050 }
    ]
  },
    {
    id: 11,
    name: "Mustard Powder",
    description: "The products are packed in specially designed laminated pouches to preserve their freshness, flavor and to enhance the shelf life.",
    image: ["/productsImages/spices/MustardPowder.jpg"],
    sold: 16,
    ingredients: "Mustered",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 55 },
    ]
  },
    {
    id: 12,
    name: "Biriyani Masala",
    description: "Wijaya Biriyani Masala",
    image: ["/productsImages/spices/BiriyaniMasala.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 60, price: 280 }
    ]
  },
    {
    id: 13,
    name: "Garam Masala",
    description: "",
    image: ["/productsImages/spices/GaramMasala.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 260 }
    ]
  },
    {
    id: 14,
    name: "Garlic Powder",
    description: "",
    image: ["/productsImages/spices/GarlicBox.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 300 }
    ]
  },
    {
    id: 15,
    name: "Musted Powder",
    description: "",
    image: ["/productsImages/spices/MustardPowder.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 55 }
    ]
  },
      {
    id: 16,
    name: "Red Rice Flour",
    description: "Thoroughly cleaned and de-stoned fresh white rice is milled under strict hygienic conditions to produce packets of rice flour.",
    image: ["/flourImages/RedRiceFlour.jpg"],
    sold: 16,
    ingredients: "Cleaned and de-stoned rice(Oryza Sativa)from current crop.",
    medicalValues: "It is rich in selenium and provides 80% of daily manganese requirement. High in fiber and can help reduce colon cancer. Brown rice helps stabilize blood sugar levels; therefore, it and mursquo’s an excellent food choice for those suffering from diabetes.",
    rating: 4.3,
    category: "flour",
    packs: [
      { size: 1000, price: 365 }
    ]
  },
      {
    id: 17,
    name: "Undu Flour",
    description: "The whole cereal grains are thoroughly screened, washed and dried prior to milling in order to remove organic and inorganic impurities commonly available in the food grains. The grains are milled hygienically and flour is packed in special laminated pouches to preserve their freshness and to extend the shelf life.",
    image: ["/flourImages/UnduFlour.jpg"],
    sold: 16,
    ingredients: "100% groung Orid seeds (Undu)",
    medicalValues: "Undu (also called Urad) enhances the digestive system, removes the waste from the body, prevents the onset of constipation and improves the quality of the mother’s milk.",
    rating: 4.3,
    category: "flour",
    packs: [
      { size: 200, price: 55 }
    ]
  },
      {
    id: 18,
    name: "White Rice Flour",
    description: "Thoroughly cleaned and de-stoned fresh rice, (red and white), is milled under strict hygienic conditions to produce packets of rice flour. The product is ideal to produce instant string hoppers, hoppers, pittu etc",
    image: ["/flourImages/WhiteRiceFlour.jpg"],
    sold: 16,
    ingredients: "100% White Rice Flour",
    medicalValues: "White rice is low in fiber and thus it is easily digested. Also white rice is great for relieving diarrhea and even morning sickness. And it is a great source of amino acids and therefore help very much to grow the body cells. Also the body needs carbohydrates to function and white rice is an excellent source.",
    rating: 4.3,
    category: "flour",
    packs: [
      { size: 1000, price: 360 }
    ]
  },
      {
    id: 19,
    name: "Kurakkan Flour",
    description: "The whole cereal grains are thoroughly screened, washed and dried prior to milling in order to remove organic and inorganic impurities commonly available in the food grains. The grains are milled hygienically and flour is packed in special laminated pouches to preserve their freshness and to extend the shelf life.",
    image: ["/flourImages/KurakkanFlour.jpg"],
    sold: 16,
    ingredients: "100% groung seeds of Eelusine Coracana(Kurakkan)",
    medicalValues: "Finger millet has a very low glycemic index thus making its digestion process slow and helping in keeping the blood sugar levels at a constant ratio. Finger millet’s are rich in dietary fiber and an excellent remedy for constipation. It is rich in thiamin, iron and calcium. Thus good for preventing anemia. and finger millet reduces the threat of stroke.",
    rating: 4.3,
    category: "flour",
    packs: [
      { size: 200, price: 190 },
      { size: 400, price: 370 }
    ]
  },
      {
    id: 20,
    name: "Atta Flour",
    description: "Atta flour is a form of wheat flour commonly used in South Asian cooking. It is whole wheat flour made from hard wheat. Hard wheat have a high protein, vitamin and pack of nutrients, so dough made out of atta flour are strong and can be rolled out very thin. Breads made from atta flour include chapati, roti and puri.",
    image: ["/flourImages/AttaFlour.jpg"],
    sold: 16,
    ingredients: "100 %  whole wheat.",
    medicalValues: "Helps in treating constipation, Helps in maintaining blood glucose level in a diabetic’s body., Helps in preventing weight gain., Helps in improving your metabolism, Help in reducing the adverse effects in your digestive tract, Prevent colon cancer, Helps in protecting skin and hair, Lowers blood pressure, Rich source of b vitamins, Prevent stroke, Prevents breast and intestinal cancer, Lowers cholesterol",
    rating: 4.3,
    category: "flour",
    packs: [
      { size: 1000, price: 450 }
    ]
  },
        {
    id: 21,
    name: "Gram Flour",
    description: "",
    image: ["/flourImages/GramFlour.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "flour",
    packs: [
      { size: 200, price: 150 },
      { size: 400, price: 250 }
    ]
  },
        {
    id: 22,
    name: "Thosai Mixture",
    description: "",
    image: ["/flourImages/ThosaiMixture.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "flour",
    packs: [
      { size: 400, price: 470 }
    ]
  },
        {
    id: 23,
    name: "Chinese Noodles",
    description: "Wijaya Noodles is manufactured using wheat flour and salt as basic ingredients. Wijaya Noodles is packed in laminated pouches to preserve its freshness for a long period.",
    image: ["/soyNoodlesPasta/ChineseNoodles.jpg"],
    sold: 16,
    ingredients: "Wheat flour & salt",
    medicalValues: "Wheat is probably the most common cereal available all over the world. Researches have proved that Wheat considerably lowers the hazards of heart diseases and regulates blood glucose levels in diabetic patients.Wheat is able to provide you with an immense energy source due in all parts of the grain kernel, including the bran, germ, and endosperm. The nutrient value of wheat is retained even after processing it into flour.",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 500, price: 270 }
    ]
  },
        {
    id: 24,
    name: "Special Noodles",
    description: "Wijaya Special Noodles is manufactured using wheat flour and salt as basic ingredients. Wijaya Special Noodles are packed in laminated pouches to preserve its freshness for a long period.",
    image: ["/soyNoodlesPasta/Noodles.jpg"],
    sold: 16,
    ingredients: "Wheat flour & salt",
    medicalValues: "Wheat is probably the most common cereal available all over the world. Researches have proved that Wheat considerably lowers the hazards of heart diseases and regulates blood glucose levels in diabetic patients.Wheat is able to provide you with an immense energy source due in all parts of the grain kernel, including the bran, germ, and endosperm. The nutrient value of wheat is retained even after processing it into flour.",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 400, price: 240 }
    ]
  },
          {
    id: 25,
    name: "Veggie Masala Noodles",
    description: "",
    image: ["/soyNoodlesPasta/VeggieMasalaNoodles.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 50, price: 55 }
    ]
  },
          {
    id: 26,
    name: "Sea Food Noodles",
    description: "",
    image: ["/soyNoodlesPasta/SeaFoodNoodles.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 50, price: 55 }
    ]
  },
          {
    id: 27,
    name: "Hot & Spicy Noodles",
    description: "",
    image: ["/soyNoodlesPasta/Hot&SpicyNoodles.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 50, price: 55 }
    ]
  },
          {
    id: 28,
    name: "Ramen Sweet & Sour",
    description: "",
    image: ["/soyNoodlesPasta/RamenSweet&Sour.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 100, price: 220 }
    ]
  },
          {
    id: 29,
    name: "Instant Noodles",
    description: "Seafood - Hot & Spicy - Vegimasala",
    image: ["/productsImages/spices/MustardPowder.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 85, price: 100 }
    ]
  },
            {
    id: 30,
    name: "Coffee Powder",
    description: "Wijaya coffee powder is manufactured using hand picked best quality dried berries produced in highlands. The roasting process is carefully monitored to preserve the characteristics of the real Sri Lankan Coffee. The product is hygienically packed in triple laminated pouches to preserve its flavor and freshness for a long period.",
    image: ["/beverages/CoffeePowder.jpg"],
    sold: 16,
    ingredients: "100% ground seed of Coffea Arabica",
    medicalValues: "Consumption of Coffee as recommended is responsible for reducing the risk of many diseases such as Alzheimer’s disease,dementia, Parkinson’s disease, heart disease, diabetes mellitus type 2, non-alcoholic fatty liver disease, cirrhosis, and gout.The presence of antioxidants in coffee has been shown to prevent free radicals from causing cell damage. And also coffee may help fight depression.",
    rating: 4.3,
    category: "beverages",
    packs: [
      { size: 50, price: 55 }
    ]
  },
            {
    id: 31,
    name: "Tea",
    description: "Wijaya tea is a finest blend of the best quality leaves picked from up country tea gardens in srilanka. Wijaya tea is packed in special laminated pouches under strict hygienic conditions to preserve its freshness and flavor.",
    image: ["/beverages/Tea.jpg"],
    sold: 16,
    ingredients: "100% Processed leaves of  Camellia Sinensis",
    medicalValues: "The benefits of tea consumption may extend throughout the body. Tea is a rich source of the flavonoids,quercetin, kaempferol, and myricetin, and researches show that high dietry intake of these compounds is associated with a reduced risk of fatal heart attacks. Research have found that drinking a half-cup of green or oolong tea per day reduced a person’s risk of high blood pressure by almost 50%. And also it is very good for fight against flu and prevents arthritis.",
    rating: 4.3,
    category: "beverages",
    packs: [
      { size: 50, price: 55 }
    ]
  },
            {
    id: 32,
    name: "BOPF Tea",
    description: "Wijaya tea is a finest blend of the best quality leaves picked from up country tea gardens in srilanka. Wijaya tea is packed in special laminated pouches under strict hygienic conditions to preserve its freshness and flavor.",
    image: ["/beverages/BOPFTea.jpg"],
    sold: 16,
    ingredients: "100% Processed leaves of  Camellia Sinensis",
    medicalValues: "The benefits of tea consumption may extend throughout the body. Tea is a rich source of the flavonoids,quercetin, kaempferol, and myricetin, and researches show that high dietry intake of these compounds is associated with a reduced risk of fatal heart attacks. Research have found that drinking a half-cup of green or oolong tea per day reduced a person’s risk of high blood pressure by almost 50%. And also it is very good for fight against flu and prevents arthritis.",
    rating: 4.3,
    category: "beverages",
    packs: [
      { size: 50, price: 55 }
    ]
  },
            {
    id: 33,
    name: "Papper Seeds",
    description: "Use high-quality raw material (Pepper) which is harvested from our own grown cultivation and modern technological cleaning method and instruments throughout the process as per food safety policy and standards of the company. Wijaya Pepper Seeds is manufactured using grade 1 pepper seeds produced in Kandy & Matale Districts to offer the best quality product to our valued customers. To maintain the quality of the product, it has been packed in a laminated food-grade polythene bag under strict hygienic procedures. Pepper seeds are thoroughly examined for fungal infestation and other impurities before grinding. Wijaya Pepper Seeds is packed in laminated pouches to protect their freshness for a long period.",
    image: ["/grains/PapperSeeds.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Pepper seeds.",
    medicalValues: "Black pepper contains antibiotic properties and improves overall digestion by reducing gas, diarrhea, constipation and colic. And pepper helps fight tooth decay and provides relief from toothache. Also black pepper is a powerful antioxidant.",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 55 }
    ]
  },
            {
    id: 34,
    name: "Coriander Seeds",
    description: "Use high quality raw material (coriander) and modern technological cleaning method and instruments through out the process as per food safety policy and standards of the company.  To maintain quality of the product, it has been packed in laminated food grade polythene bag under strict hygienic procedures.",
    image: ["/grains/CorianderSeeds.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Coriander seeds.",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 100, price: 110 }
    ]
  },
            {
    id: 35,
    name: "Cumin Seeds",
    description: "Use high quality raw material (Cumin) and modern technological cleaning method and instruments through out the process as per food safety policy and standards of the company. To maintain quality of the product, it has been packed in laminated food grade polythene bag under strict hygienic procedures.",
    image: ["/grains/CuminSeeds.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Cumin seeds.",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 140 }
    ]
  },
              {
    id: 36,
    name: "Fennel Seeds",
    description: "Use high quality raw material (Fennel) and modern technological cleaning method and instruments through out the process as per food safety policy and standards of the company. To maintain quality of the product, it has been packed in laminated food grade polythene bag under strict hygienic procedures.",
    image: ["/grains/FennelSeeds.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Fennel seeds.",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 80 }
    ]
  },
              {
    id: 37,
    name: "Fenugreek Seeds",
    description: "Use high quality raw material (Fenugreek) and modern technological cleaning method and instruments through out the process as per food safety policy and standards of the company. To maintain quality of the product and it has been packed in laminated food grade polythene bag under strict hygienic procedures.",
    image: ["/grains/FenugreekSeeds.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Fenugreek seeds.",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 45 }
    ]
  },
              {
    id: 38,
    name: "Mustard Seeds",
    description: "Use high quality raw material (Mustard) and modern technological cleaning method and instruments through out the process as per food safety policy and standards of the company. To maintain quality of the product, it has been packed in laminated food grade polythene bag under strict hygienic procedures.",
    image: ["/grains/MustardSeeds.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Mustard seeds.",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 45 }
    ]
  },
              {
    id: 39,
    name: "Cardamom",
    description: "Use high quality raw material (Cardamom) which harvested from our own grown cultivation and modern technological cleaning method and instruments through out the process as per food safety policy and standards of the company. To maintain quality of the product, it has been packed in laminated food grade polythene bag under strict hygienic procedures.",
    image: ["/grains/Cardamom.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Cardamom.",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 55 }
    ]
  },
              {
    id: 40,
    name: "Cloves Seeds",
    description: "Use high quality raw material (Cloves) which harvested from our own grown cultivation and modern technological cleaning method and instruments through out the process as per food safety policy and standards of the company. To maintain quality of the product, it has been packed in laminated food grade polythene bag under strict hygienic procedures.",
    image: ["/grains/ClovesSeeds.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Cloves Buds.",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 55 }
    ]
  },
              {
    id: 41,
    name: "Cinnamon Seeds",
    description: "Use high quality raw material (Cinnamon) which harvested from our own grown cultivation and modern technological cleaning method and instruments through out the process as per food safety policy and standards of the company. To maintain quality of the product, it has been packed in laminated food grade polythene bag under strict hygienic procedures.",
    image: ["/grains/CinnamonSeeds.jpg"],
    sold: 16,
    ingredients: "100 % cleaned FAQ Cinnamon Sticks (quills).",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 55 }
    ]
  },
                {
    id: 42,
    name: "Garcinia",
    description: "",
    image: ["/grains/Garcinia.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Garcinia.",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 55 }
    ]
  },
                {
    id: 43,
    name: "Soya Nuggets – Cuttlefish Taste",
    description: "Soya Nuggets – Cuttlefish Taste",
    image: ["/soya/SoyaNuggetsCuttlefishTaste.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 50, price: 70 },
      { size: 90, price: 140 }
    ]
  },
                {
    id: 44,
    name: "Soya Nuggets – Curry Taste",
    description: "Soya Nuggets – Curry Taste",
    image: ["/soya/SoyaNuggetsCurryTaste.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 50, price: 70 },
      { size: 90, price: 140 }
    ]
  },
                {
    id: 45,
    name: "Soya Nuggets – Devilled Chicken Taste",
    description: "Soya Nuggets – Devilled Chicken Taste",
    image: ["/soya/SoyaNuggetsDevilledChickenTaste.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 60, price: 110 }
    ]
  },
                {
    id: 46,
    name: "Soya Nuggets – Polos Taste",
    description: "Soya Nuggets – Polos Taste",
    image: ["/soya/SoyaNuggetsPolosTaste.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 50, price: 70 },
      { size: 90, price: 140 }
    ]
  },
                {
    id: 47,
    name: "Soya Nuggets – Prawns Taste",
    description: "Soya Nuggets – Prawns Taste",
    image: ["/soya/SoyaNuggetsPrawnsTaste.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 50, price: 70 },
      { size: 90, price: 140 }
    ]
  },
                {
    id: 48,
    name: "Soya Nuggets – Chicken Taste",
    description: "Soya Nuggets – Chicken Taste",
    image: ["/soya/SoyaNuggetsChickenTaste.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 50, price: 70 },
      { size: 90, price: 140 }
    ]
  },
                  {
    id: 49,
    name: "Papadam",
    description: "Wijaya special Pappadam is manufactured manually to preserve its crispiness and to add an extraordinary taste to the Sri Lankan plate. The highest quality ingredients available in the local market are used in manufacturing the product.",
    image: ["/grocery/Papadam.jpg"],
    sold: 16,
    ingredients: "Wheat flour50%,Orid flour 50% Sodium Bicarbonate,Edible common Salt.",
    medicalValues: "Undu (also called Urad) enhances the digestive system because of its rich fiber content. Also it is  helpful in reducing the damage to the arties wall because of the rich supply of magnesium and folate levels. Wheat is probably the most common cereal available all over the world. Research has proved that Wheat considerably lowers the hazards of heart diseases and regulates blood glucose levels in diabetic patients.",
    rating: 4.3,
    category: "grocery",
    packs: [
      { size: 50, price: 55 }
    ]
  },
                  {
    id: 50,
    name: "Table Salt",
    description: "Wijaya Table Salt is free flow,99.9% pure Sodium Chloride crystals. Wijaya Tabel Salt contains Iodine as stipulated in the Sri lanka Standards.",
    image: ["/grocery/TableSalt.jpg"],
    sold: 16,
    ingredients: "99.9% Pure Sodium Chloride Crystals",
    medicalValues: "Recommended amounts of salt give different type of benefits. It is a good remedy for sore throat. Salt can also be used to cure burns or injuries and good for toothaches.",
    rating: 4.3,
    category: "grocery",
    packs: [
      { size: 400, price: 150 },
      { size: 1000, price: 290 }
    ]
  },
                  {
    id: 51,
    name: "Sago",
    description: "Sago",
    image: ["/grocery/Sago.jpg"],
    sold: 16,
    ingredients: "100% Sago",
    medicalValues: "Sago is rich in calcium, magnesium and potassium, and low in sodium.Sago root decoction is a traditional cure for fever and headache.",
    rating: 4.3,
    category: "grocery",
    packs: [
      { size: 50, price: 55 }
    ]
  },
                  {
    id: 52,
    name: "Goraka Cream",
    description: "Goraka Cream",
    image: ["/grocery/GorakaCream.jpg"],
    sold: 16,
    ingredients: "Pure Goraka and Salt",
    medicalValues: "",
    rating: 4.3,
    category: "grocery",
    packs: [
      { size: 100, price: 100 }
    ]
  },
                  {
    id: 53,
    name: "Chinese Chilli Paste",
    description: "",
    image: ["/grocery/ChineseChilliPaste.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "grocery",
    packs: [
      { size: 50, price: 55 }
    ]
  },
                  {
    id: 54,
    name: "Maldive Fish Sambol",
    description: "",
    image: ["/grocery/MaldiveFishSambol.jpg"],
    sold: 16,
    ingredients: "",
    medicalValues: "",
    rating: 4.3,
    category: "grocery",
    packs: [
      { size: 50, price: 55 }
    ]
  },
                  {
    id: 55,
    name: "Watawala Tea",
    description: "Beloved by Sri Lankans for its unrivalled freshness and strong flavour profile, Watawala Tea is grown in the lush green hills of central Sri Lanka. Good agricultural practices and careful nurturing come together to produce fine Sri Lankan teas that are blended in our state-of-the-art processing plant to create Watawala Tea, the most consumed tea brand in Sri Lanka. Introduced in 2002, Watawala Tea has been recognised as the ‘Most Popular Hot Beverage Brand’ in Sri Lanka at the SLIM People’s Awards for five continuous years since 2016.",
    image: ["/beverages/WatawalaTea.jpg"],
    sold: 16,
    ingredients: "100% Processed leaves of  Camellia Sinensis",
    medicalValues: "",
    rating: 4.3,
    category: "beverages",
    packs: [
      { size: 50, price: 150 },
      { size: 100, price: 300 }
    ]
  },
                  {
    id: 56,
    name: "Cummin Powder",
    description: "Wijaya cummin powder is manufactured using premium quality cumin under the strict hygienic conditions. The products are packed in specially designed laminated pouches to preserve their freshness, flavor and to enhance the shelf life. 100% Cummin Powder.",
    image: ["/spices/CumminPowder.jpg"],
    sold: 16,
    ingredients: "Cumin",
    medicalValues: "Cumin seed – Excellent source of Iron, thus lead to effective blood circulation and healthy immune system. Also contains anti-carcinogenic effect.",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 50, price: 150 }
    ]
  },
                  {
    id: 57,
    name: "Instant Noodles Family Pack",
    description: "Wijaya Special Noodles is manufactured using wheat flour and salt as basic ingredients. Wijaya Special Noodles are packed in laminated pouches to preserve its freshness for a long period.",
    image: ["/soyNoodlesPasta/InstantNoodlesFamilyPack.jpg"],
    sold: 16,
    ingredients: "Wheat flour & salt",
    medicalValues: "Wheat is probably the most common cereal available all over the world. Researches have proved that Wheat considerably lowers the hazards of heart diseases and regulates blood glucose levels in diabetic patients.Wheat is able to provide you with an immense energy source due in all parts of the grain kernel, including the bran, germ, and endosperm. The nutrient value of wheat is retained even after processing it into flour.",
    rating: 4.3,
    category: "soyaNoodlesPasta",
    packs: [
      { size: 375, price: 375 }
    ]
  },
  //       {
  //   id: 18,
  //   name: "White Rice Flour",
  //   description: "Thoroughly cleaned and de-stoned fresh rice, (red and white), is milled under strict hygienic conditions to produce packets of rice flour. The product is ideal to produce instant string hoppers, hoppers, pittu etc",
  //   image: ["/flourImages/WhiteRiceFlour.jpg"],
  //   sold: 16,
  //   ingredients: "100% White Rice Flour",
  //   medicalValues: "White rice is low in fiber and thus it is easily digested. Also white rice is great for relieving diarrhea and even morning sickness. And it is a great source of amino acids and therefore help very much to grow the body cells. Also the body needs carbohydrates to function and white rice is an excellent source.",
  //   rating: 4.3,
  //   category: "flour",
  //   packs: [
  //     { size: 50, price: 55 }
  //   ]
  // },
  //                 {
  //   id: 58,
  //   name: "Hopper Flour",
  //   description: "",
  //   image: [""],
  //   sold: 16,
  //   ingredients: "",
  //   medicalValues: "",
  //   rating: 4.3,
  //   category: "",
  //   packs: [
  //     { size: 50, price: 55 }
  //   ]
  // },
                  {
    id: 59,
    name: "Roasted Fenugreek",
    description: "Use high quality raw material (Fenugreek) and modern technological cleaning method and instruments through out the process as per food safety policy and standards of the company. To maintain quality of the product and it has been packed in laminated food grade polythene bag under strict hygienic procedures.",
    image: ["/grains/FenugreekSeeds.jpg"],
    sold: 16,
    ingredients: "100 % cleaned Fenugreek seeds.",
    medicalValues: "",
    rating: 4.3,
    category: "spicesGrains",
    packs: [
      { size: 100, price: 125 }
    ]
  },
  //                 {
  //   id: 60,
  //   name: "",
  //   description: "",
  //   image: [""],
  //   sold: 16,
  //   ingredients: "",
  //   medicalValues: "",
  //   rating: 4.3,
  //   category: "",
  //   packs: [
  //     { size: 50, price: 55 }
  //   ]
  // },
];
