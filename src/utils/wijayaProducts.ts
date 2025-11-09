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
];
