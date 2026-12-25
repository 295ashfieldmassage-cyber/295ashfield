/* ============================================================
   295 ASHFIELD — SINGLE EDITABLE ROSTER FILE
   客户以后只需要修改此文件：人员资料、图片、Hover图片、每周排班。
   Hover photos rotate while the pointer stays on a profile.
============================================================ */
(function () {
  const profiles = {
    Domi: {
      name: "Domi",
      nationality: "Chinese",
      height: "160 cm",
      weight: "44 kg",
      age: 21,
      cup: "B",
      description: "New young Chinese team member",
      image: "images/domi.jpg",
      hoverImages: [
        "images/domi1.jpg",
        "images/domi2.jpg",
        "images/domi3.jpg"
      ]
    },
    Sky: {
      name: "Sky",
      nationality: "Thai",
      height: "168 cm",
      weight: "48 kg",
      age: 22,
      cup: "B",
      description: "New tall and slim Thai team member",
      image: "images/sky.jpg",
      hoverImages: [
        "images/sky1.jpg",
        "images/sky2.jpg",
        "images/sky3.jpg",
        "images/sky4.jpg",
        "images/sky5.jpg",
        "images/sky6.jpg"
      ]
    },
    Doris: {
      name: "Doris",
      nationality: "Chinese",
      height: "164 cm",
      weight: "52 kg",
      age: 23,
      cup: "D",
      description: "Adorable Chinese team member",
      image: "images/doris.jpg",
      hoverImages: [
        "images/Doris1.jpg",
        "images/Doris2.jpg",
        "images/Doris3.jpg",
        "images/Doris4.jpg",
        "images/Doris5.jpg",
        "images/Doris6.jpg"
      ]
    },
    Lucy: {
      name: "Lucy",
      nationality: "Chinese",
      height: "162 cm",
      weight: "54 kg",
      age: 23,
      cup: "D",
      description: "Excellent Chinese massage practitioner",
      image: "images/lucy.jpg",
      hoverImages: [
        "images/lucy1.jpg",
        "images/lucy2.jpg",
        "images/lucy3.jpg"
      ]
    },
    Lulu: {
      name: "Lulu",
      nationality: "Chinese",
      height: "165 cm",
      weight: "57 kg",
      age: 26,
      cup: "E",
      description: "Confident and friendly Chinese team member",
      image: "images/lulu.jpg"
    },
    Aya: {
      name: "Aya",
      nationality: "Chinese",
      height: "169 cm",
      weight: "50 kg",
      age: 24,
      cup: "C",
      description: "Friendly Chinese team member",
      image: "images/aya.jpg",
      hoverImages: []
  
    },
    Sofia: {
      name: "Sofia",
      nationality: "Filipino",
      height: "164 cm",
      weight: "54 kg",
      age: 23,
      cup: "D",
      description: "Cute Filipino team member",
      image: "images/sofia.jpg",
      hoverImages: [
        "images/sofia1.jpg",
        "images/sofia2.jpg",
        "images/sofia3.jpg",
        "images/sofia4.jpg"
      ]
    },
    Ayumi: {
      name: "Ayumi",
      nationality: "Japanese",
      height: "166 cm",
      weight: "49 kg",
      age: 28,
      cup: "D",
      description: "Fun cosplay-loving Japanese team member",
      image: "images/Ayumi.jpg",
      hoverImages: [
        "images/Ayumi1.jpg",
        "images/Ayumi2.jpg",
        "images/Ayumi3.jpg",
        "images/Ayumi4.jpg"
      ]
     },
    Mizuki: {
      name: "Mizuki",
      nationality: "Japanese",
      height: "166 cm",
      weight: "49 kg",
      age: 24,
      cup: "D",
      description: "Fun cosplay-loving Japanese team member",
      image: "images/mizuki.jpg",
      hoverImages: [
        "images/mizuki1.jpg",
        "images/mizuki2.jpg",
        "images/mizuki3.jpg",
        "images/mizuki4.jpg"
      ]
    },
    Melody: {
      name: "Melody",
      nationality: "Brazilian",
      height: "165 cm",
      weight: "50 kg",
      age: 22,
      cup: "D",
      description: "Gorgeous Brazilian team member",
      image: "images/Melody.jpg",
      hoverImages: [
        "images/Melody1.jpg",
        "images/Melody2.jpg",
        "images/Melody3.jpg",
        "images/Melody4.jpg"
      ]
    },
    Ruby: {
      name: "Ruby",
      nationality: "Chinese",
      height: "160 cm",
      weight: "46 kg",
      age: 22,
      cup: "B",
      description: "Gorgeous Fresh-faced team member",
      image: "images/ruby.jpg",
      hoverImages: [
        "images/ruby1.jpg",
        "images/ruby2.jpg",
        "images/ruby3.jpg",
        "images/ruby4.jpg"
      ]
    },
    Kk: {
      name: "Kk",
      nationality: "Chinese",
      height: "164 cm",
      weight: "48 kg",
      age: 20,
      cup: "D",
      description: "Gorgeous Chinese team member",
      image: "images/kk.jpg",
      hoverImages: [
        "images/kk1.jpg",
        "images/kk2.jpg",
        "images/kk3.jpg",
        "images/kK4.jpg"
      ]
    },
    Lina: {
      name: "Lina",
      nationality: "Korean",
      height: "159 cm",
      weight: "46 kg",
      age: 22,
      cup: "C",
      description: "Lovely Korean beauty",
      image: "images/lina.jpg",
      hoverImages: [
        "images/lina1.jpg",
        "images/lina2.jpg",
        "images/lina3.jpg",
        "images/lina4.jpg",
        "images/lina5.jpg",
        "images/lina6.jpg",
        "images/lina7.jpg"
      ]
    },
    Jeniffer: {
      name: "Jeniffer",
      nationality: "Singaporean",
      height: "168 cm",
      weight: "50 kg",
      age: 26,
      cup: "D",
      description: "Glamorous Singaporean team member",
      image: "images/Jenifer.jpg",
      hoverImages: [
        "images/Jenifer1.jpg",
        "images/Jenifer2.jpg",
        "images/Jenifer3.jpg"
      ]
    },
    Mina: {
      name: "Mina",
      nationality: "Thai",
      height: "165 cm",
      weight: "57 kg",
      age: 28,
      cup: "E",
      description: "Friendly Thai team member",
      image: "images/mina.jpg",
      hoverImages: [
        "images/Mina1.jpg",
        "images/Mina2.jpg",
        "images/Mina3.jpg"
      ]
    },
    Isabella: {
      name: "Isabella",
      nationality: "Chinese",
      height: "162 cm",
      weight: "50 kg",
      age: 23,
      cup: "D",
      description: "Stunning Chinese team member",
      image: "images/Isabella.jpg"
    },
    Angela: {
      name: "Angela",
      nationality: "Chinese",
      height: "165 cm",
      weight: "49 kg",
      age: 21,
      cup: "C",
      description: "Friendly Chinese team member",
      image: "images/Angela.jpg"
    },
    Candice: {
      name: "Candice",
      nationality: "Taiwanese",
      height: "166 cm",
      weight: "48 kg",
      age: 22,
      cup: "C",
      description: "Friendly Taiwanese team member",
      image: "images/candice.jpg"
   
  
    },
    May: {
      name: "May",
      nationality: "Chinese",
      height: "166 cm",
      weight: "54kg",
      age: 24,
      cup: "D",
      description: "Gorgeous Chinese team member",
      image: "images/may.jpg",
      hoverImages: [
        "images/may1.jpg",
        "images/may2.jpg",
        "images/may3.jpg"
      ]
    },
   
    Andie: {
      name: "Andie",
      nationality: "Korean",
      height: "166 cm",
      weight: "60 kg",
      age: 29,
      cup: "D",
      description: "Charming Korean team member",
      image: "images/andie.jpg",
       hoverImages: [
        "images/andie1.jpg",
        "images/andie2.jpg",
        "images/andie3.jpg"
      ]
    },
    Anna: {
      name: "Anna",
      nationality: "Australian",
      height: "166 cm",
      weight: "49 kg",
      age: 30,
      cup: "B",
      description: "Blonde, blue-eyed Australian team member",
      image: "images/anna.jpg",
       hoverImages: [
        "images/anna1.jpg",
        "images/anna2.jpg",
        "images/anna3.jpg"
      ]
    },
    Rina: {
      name: "Rina",
      nationality: "Chinese",
      height: "169 cm",
      weight: "58 kg",
      age: 20,
      cup: "D",
      description: "University student",
      image: "images/Rina.jpg"
    },
    Ai: {
      name: "Ai",
      nationality: "Japanese",
      height: "158 cm",
      weight: "43 kg",
      age: 19,
      cup: "B",
      description: "Fresh-faced Japanese beauty",
      image: "images/ai.jpg",
      hoverImages: [
        "images/ai1.jpg",
        "images/ai2.jpg",
        "images/ai3.jpg"
      ]

    },
     Alice: {
      name: "Alice",
      nationality: "Chinese",
      height: "168 cm",
      weight: "49 kg",
      age: 24,
      cup: "C",
      description: "Tall young Chinese beauty",
      image: "images/alice.jpg",
      hoverImages: [
        "images/alice1.jpg",
        "images/alice2.jpg",
        "images/alice3.jpg",
        "images/alice4.jpg"
      ]
    },
    Jade: {
      name: "Jade",
      nationality: "Chinese",
      height: "165 cm",
      weight: "50 kg",
      age: 20,
      cup: "C",
      description: "Sweet and fresh student style",
      image: "images/Jade.jpg",
      hoverImages: [
        "images/jdae1.jpg",
        "images/jade2.jpg",
        "images/jade3.jpg"
      ]
    },
    Wendy: {
      name: "Wendy",
      nationality: "Chinese",
      height: "170 cm",
      weight: "49 kg",
      age: 21,
      cup: "B",
      description: "Tall, stunning Chinese beauty",
      image: "images/Wendy.jpg",
      hoverImages: [
        "images/wendy1.jpg",
        "images/wendy2.jpg",
        "images/wendy3.jpg"
      ]
     },
    Erin: {
      name: "Erin",
      nationality: "Chinese",
      height: "165cm",
      weight: "49 kg",
      age: 21,
      cup: "B",
      description: "TOP1, stunning Chinese beauty",
      image: "images/erin.jpg",
      hoverImages: [
        "images/erin1.jpg",
        "images/erin.jpg"
      
      ]
  
    },
     Tia: {
      name: "Tia",
      nationality: "Vietnam",
      height: "160 cm",
      weight: "54 kg",
      age: 28,
      cup: "D",
      description: "Playfull Friendly Vietnam team member",
      image: "images/tia.jpg",
      hoverImages: [
        "images/tia1.jpg",
        "images/tia2.jpg",
        "images/tia3.jpg"
      ]
     },
     Rose: {
      name: "Rose",
      nationality: "Vietnam",
      height: "162 cm",
      weight: "55 kg",
      age: 26,
      cup: "D",
      description: "Playfull Friendly Vietnam team member",
      image: "images/rose.jpg",
      hoverImages: [
        "images/rose1.jpg",
        "images/rose2.jpg",
        "images/rose3.jpg"
      ]
      },
     Bella: {
      name: "Bella",
      nationality: "Vietnam",
      height: "163 cm",
      weight: "55 kg",
      age: 24,
      cup: "D",
      description: "Playfull Friendly Vietnam team member",
      image: "images/bella.jpg",
      hoverImages: [
        "images/bella1.jpg",
        "images/bella2.jpg",
        "images/bella3.jpg"
      ]
    },
     Liya: {
      name: "Liya",
      nationality: "Thai",
      height: "166 cm",
      weight: "51 kg",
      age: 21,
      cup: "D",
      description: "Beauty Friendly Thai team member",
      image: "images/liya.jpg",
      hoverImages: [
        "images/liya1.jpg",
        "images/liya2.jpg",
        "images/liya3.jpg"
      ]
     },
     Kim: {
      name: "Kim",
      nationality: "Russia",
      height: "168cm",
      weight: "50 kg",
      age: 23,
      cup: "D",
      description: "Beauty Friendly Russia team member",
      image: "images/kim.jpg",
      hoverImages: [
        "images/kim1.jpg",
        "images/kim2.jpg",
        "images/kim3.jpg"
      ]
    },
     Sasa: {
      name: "Sasa",
      nationality: "Chinese",
      height: "166 cm",
      weight: "55 kg",
      age: 25,
      cup: "D",
      description: "Open M Friendly Chinese team member",
      image: "images/sasa.jpg",
      hoverImages: [
        "images/sasa1.jpg",
        "images/sasa2.jpg",
        "images/sasa3.jpg"
      ]
     
     },
     Moon: {
      name: "Moon",
      nationality: "Vietnam",
      height: "163 cm",
      weight: "55 kg",
      age: 26,
      cup: "D",
      description: "Beauty Friendly Vietnam team member",
      image: "images/moon.jpg",
      hoverImages: [
        "images/moon1.jpg",
        "images/moon2.jpg",
        "images/moon3.jpg"
      ]
    
    },
     Kitty: {
      name: "Kitty",
      nationality: "Indonesia",
      height: "162 cm",
      weight: "55 kg",
      age: 26,
      cup: "D",
      description: "Beauty Friendly Indonesia team member",
      image: "images/kitty.jpg",
      hoverImages: [
        "images/kitty1.jpg",
        "images/kitty2.jpg",
        "images/kitty3.jpg"
      ]

    },
     Fiona: {
      name: "Fiona",
      nationality: "Chinese",
      height: "162 cm",
      weight: "55 kg",
      age: 24,
      cup: "D",
      description: " Friendly and Excellent skills Chinese team member",
      image: "images/fiona.jpg",
      hoverImages: [
        "images/fiona1.jpg",
        "images/fiona2.jpg",
        "images/fiona3.jpg"
      ]
    
    },
     Bruna: {
      name: "Bruna",
      nationality: "Argentina",
      height: "168 cm",
      weight: "55 kg",
      age: 21,
      cup: "D",
      description: " Super Model Argentina team member",
      image: "images/bruna.jpg",
      hoverImages: [
        "images/bruna1.jpg",
        "images/bruna2.jpg",
        "images/bruna3.jpg"
      ]
    },
     Ashley: {
      name: "Ashley",
      nationality: "Australian",
      height: "168 cm",
      weight: "63 kg",
      age: 27,
      cup: "D",
      description: " Natual Busty Sweet team member 2-8pm",
      image: "images/ashley.jpg",
      hoverImages: [
        "images/ashley1.jpg",
        "images/ashley2.jpg",
        "images/ashley3.jpg"
      ]
    },
     Dodo: {
      name: "Dodo",
      nationality: "Vietnam",
      height: "166 cm",
      weight: "50 kg",
      age: 21,
      cup: "D",
      description: " New to Industry team member",
      image: "images/dodo.jpg",
      hoverImages: [
        "images/dodo1.jpg",
        "images/dodo2.jpg",
        "images/dodo3.jpg"
      ]
    
     },
     Mona: {
      name: "Mona",
      nationality: "Thai",
      height: "163 cm",
      weight: "50 kg",
      age: 21,
      cup: "D",
      description: " New Pretty thai team member",
      image: "mona.jpg",
      hoverImages: [
        "mona1.jpg",
        "mona2.jpg",
        "mona3.jpg"
      ]
    
    },
     Lola: {
      name: "Lola",
      nationality: "Chinese",
      height: "167 cm",
      weight: "56 kg",
      age: 29,
      cup: "D",
      description: " Open minded service Chinese team member",
      image: "lola.jpg",
      hoverImages: [
        "lola1.jpg",
        "lola2.jpg"
     
      ]
    
    },
     Enaya: {
      name: "Enaya",
      nationality: "Indian",
      height: "166cm",
      weight: "56 kg",
      age: 20,
      cup: "D",
      description: " Stunning Indian team member",
     image: "images/enaya.jpg",
      hoverImages: [
        "images/enaya1.jpg",
        "images/enaya2.jpg",
        "images/enaya3.jpg"
      ]
    
    },
    Amber: {
      name: "Amber",
      nationality: "Taiwanese",
      height: "160 cm",
      weight: "50 kg",
      age: 23,
      cup: "B",
      role: "Massage Practitioner",
      description: "Highly skilled massage practitioner",
      image: "images/amber.jpg"
    
    },
    Rani: {
      name: "Rani",
      nationality: "India",
      height: "163cm",
      weight: "57 kg",
      age: 20,
      cup: "D",
      role: "Massage Practitioner",
      description: "Highly skilled massage practitioner",
      image: "images/rani.jpg",
      hoverImages: [
        "images/rani1.jpg",
        "images/rani2.jpg",
        "images/rani3.jpg"
      ]
      
    },
    Aria: {
      name: "Aria",
      nationality: "Africa",
      height: "175 cm",
      weight: "55 kg",
      age: 21,
      cup: "B",
      role: "super model ",
      description: "Charming young africa ",
      image: "images/aria.jpg",
      hoverImages: [
        "images/aria1.jpg",
        "images/aria2.jpg",
        "images/aria3.jpg"
      ]
    },
    Mia: {
      name: "Mia",
      nationality: "Jap mix Europe",
      height: "170 cm",
      weight: "53kg",
      age: 20,
      cup: "C",
      role: "super model ",
      description: "Charming young Jap mix Europe ",
      image: "images/mia.jpg",
      hoverImages: [
        "images/mia1.jpg",
        "images/mia2.jpg",
        "images/mia3.jpg",
        "images/mia4.jpg"
       ]
     },
    Monica: {
      name: "Monica",
      nationality: "Africa",
      height: "173cm",
      weight: "50 kg",
      age: 19,
      cup: "C",
      role: "super nice Model ",
      description: "Charming Open minded Africa ",
      image: "images/monica.jpg",
      hoverImages: [
        "images/monica1.jpg",
        "images/monica2.jpg",
        "images/monicas3.jpg"
      ]
    },
    Amanda: {
      name: "Amanda",
      nationality: "Chinese",
      height: "162cm",
      weight: "55 kg",
      age: 23,
      cup: "B",
      role: "Open minded Friendly Chinese ",
      description: "Charming Chinese Girl ",
      image: "amanda.jpg",
      hoverImages: [
        "amanda1.jpg",
        "amanda2.jpg",
        "amanda3.jpg"
      ]

    }, 
    Tongtong: {
      name: "Tongtong",
      nationality: "Chinese",
      height: "165cm",
      weight: "51kg",
      age: 23,
      cup: "D",
      role: "Stunning Friendly Chinese",
      description: "Charming Chinese Girl ",
      image: "tongtong.jpg",
      hoverImages: [
        "tongtong1.jpg",
        "tongtong2.jpg",
        "tongtong3.jpg"
      ]
     }, 
    Ally: {
      name: "Ally",
      nationality: "Chinese",
      height: "166cm",
      weight: "58kg",
      age: 24,
      cup: "D",
      role: "Stunning and Excellent service &Friendly Chinese",
      description: "Wonderfull Chinese Girl ",
      image: "ally.jpg",
      hoverImages: [
        "ally1.jpg",
        "ally2.jpg",
        "ally3.jpg"
      ]
      }, 
    Tiffany: {
      name: "Tiffany",
      nationality: "Chinese",
      height: "166cm",
      weight: "55kg",
      age: 24,
      cup: "D",
      role: "Stunning and Excellent service &Friendly Chinese",
      description: "Wonderfull Chinese Girl ",
      image: "tiffany.jpg",
      hoverImages: [
        "tiffany1.jpg",
        "tiffany2.jpg",
        "tiffany3.jpg"
      ]
     }, 
    Karin: {
      name: "Karin",
      nationality: "Chinese",
      height: "165cm",
      weight: "50kg",
      age: 24,
      cup: "D",
      role: "Excellent service &Friendly Chinese",
      description: "Wonderfull Chinese Girl ",
      image: "karin.jpg",
      hoverImages: [
        "karin1.jpg",
        "karin2.jpg",
        "karin3.jpg"
      ]
     }, 
    Jolie: {
      name: "Jolie",
      nationality: "Vietnam",
      height: "165cm",
      weight: "57kg",
      age: 24,
      cup: "D",
      role: "Nice service &Friendly Vietnam",
      description: "Wonderfull Vietnam Girl ",
      image: "images/jolie.jpg",
      hoverImages: [
        "images/jolie1.jpg",
        "images/jolie2.jpg",
        "images/jolie3.jpg"
      ]

    },
    Angelina: {
      name: "Angelina",
      nationality: "French",
      height: "165 cm",
      weight: "65 kg",
      age: 29,
      cup: "D",
      role: "Good at cosplay-loving",
      description: "Friendly massage practitioner",
      image: "images/angelina.jpg",
      hoverImages: [
        "images/angelina1.jpg",
        "images/angelina2.jpg",
        "images/anglina3.jpg"
      ]
     },
    Kama: {
      name: "Kama",
      nationality: "Spain",
      height: "167cm",
      weight: "53kg",
      age: 26,
      cup: "D",
      role: "More fun more playful",
      description: "Friendly massage practitioner",
      image: "images/kama.jpg",
      hoverImages: [
        "images/kama1.jpg",
        "images/kama2.jpg",
        "images/kama3.jpg"
      ]
       },
    Apple: {
      name: "Apple",
      nationality: "Chinese",
      height: "167cm",
      weight: "55 kg",
      age: 23,
      cup: "D",
      role: "Good at NURU Massage",
      description: "Friendly massage practitioner",
      image: "images/apple.jpg",
      hoverImages: [
        "images/apple1.jpg",
        "images/apple3.jpg",
        "images/apple4.jpg",
        "images/apple5.jpg",
        "images/apple6.jpg"
      ]
      },
    Sarah: {
      name: "Sarah",
      nationality: "Japanese",
      height: "171cm",
      weight: "47kg",
      age: 19,
      cup: "B",
      role: "TOP1 Highly Recommend",
      description: "Friendly massage practitioner",
      image: "images/sarah.jpg",
      hoverImages: [
        "images/sarah1.jpg",
        "images/sarah2.jpg",
        "images/sarah3.jpg"
      ]
       },
    Chloe: {
      name: "Chloe",
      nationality: "Colombian",
      height: "168cm",
      weight: "57kg",
      age: 23,
      cup: "B",
      role: "Sexy and charmnig body",
      description: "Friendly massage practitioner",
      image: "images/chloe.jpg",
      hoverImages: [
        "images/chloe1.jpg",
        "images/chloe2.jpg",
        "images/chloe3.jpg"
      ]
           },
    Hebe: {
      name: "Hebe",
      nationality: "Chinese",
      height: "165cm",
      weight: "52kg",
      age: 23,
      cup: "C",
      role: "Sexy and charmnig body",
      description: "Friendly open minded massage practitioner",
      image: "images/hebe.jpg",
      hoverImages: [
        "images/hebe1.jpg",
        "images/hebe2.jpg",
        "images/hebe3.jpg"
      ]
           },
    Bianca: {
      name: "Bianca",
      nationality: "Brazil",
      height: "167cm",
      weight: "57kg",
      age: 19,
      cup: "D",
      role: "Sexy and charmnig body",
      description: "10-4PM ",
      image: "images/bianca.jpg",
      hoverImages: [
        "images/bianca1.jpg",
        "images/bianca2.jpg",
        "images/bianca3.jpg"
      ]
           },
    Nina: {
      name: "Nina",
      nationality: "Chinese",
      height: "166cm",
      weight: "45kg",
      age: 29,
      cup: "B",
      role: "More playful More fun",
      description: "Open minded",
      image: "images/nina.jpg",
      hoverImages: [
        "images/nina1.jpg",
        "images/nina2.jpg",
        "images/nina3.jpg",
        "images/nina4.jpg"
      ]
           },
    Vicky: {
      name: "vicky",
      nationality: "Korean",
      height: "164cm",
      weight: "47kg",
      age: 19,
      cup: "C",
      role: "Cute face and charmnig body",
      description: "New young chinese",
      image: "images/vicky.jpg",
      hoverImages: [
        "images/vicky1.jpg",
        "images/vicky2.jpg",
        "images/vicky3.jpg",
        "images/vicky4.jpg"
      ]
           },
    Crystal: {
      name: "Crystal",
      nationality: "Africa",
      height: "169cm",
      weight: "49kg",
      age: 20,
      cup: "C",
      role: "Cute face and charmnig body",
      description: "Open minded model",
      image: "images/crystal.jpg",
      hoverImages: [
        "images/crystal1.jpg",
        "images/crystal2.jpg"
       
      ]
           },    
    Lucky: {
      name: "Lucky",
      nationality: "Chinese",
      height: "164 cm",
      weight: "49 kg",
      age: 23,
      cup: "C",
      role: "Sexy Charming young girl",
      description: "Friendly massage practitioner",
      image: "images/lucky.jpg",
      hoverImages: [
        "images/lucky1.jpg",
        "images/lucky2.jpg",
        "images/lucky3.jpg"
          ]
     },
    Lemon: {
      name: "Lemon",
      nationality: "Chinese",
      height: "164 cm",
      weight: "42 kg",
      age: 20,
      cup: "B",
      role: "Sexy Charming young girl",
      description: "Friendly massage practitioner",
      image: "images/lemon.jpg",
      hoverImages: [
        "images/lemon1.jpg",
        "images/lemon2.jpg",
        "images/lemon3.jpg"
          ]

    },
    Abby: {
      name: "Abby",
      nationality: "Africa",
      height: "169 cm",
      weight: "56 kg",
      age: 23,
      cup: "D",
      role: "Sexy Charming africa girl",
      description: "Open minded massage practitioner",
      image: "images/abby.jpg",
      hoverImages: [
        "images/abby1.jpg",
        "images/abby2.jpg"
          ]

    },
    Xixi: {
      name: "Xixi",
      nationality: "Chinese",
      height: "164 cm",
      weight: "50 kg",
      age: 22,
      cup: "E",
      role: "New Pretty young Chinese girl",
      description: "Soft and Hard massage practitioner",
      image: "images/xixi.jpg",
      hoverImages: [
        "images/xixi1.jpg",
        "images/xixi2.jpg",
         "images/xixi3.jpg",
        "images/xixi4.jpg"
          ]

    },
    Nana: {
      name: "Nana",
      nationality: "Japanese",
      height: "167 cm",
      weight: "57kg",
      age: 29,
      cup: "D",
      role: "Sexy Charming friendly Japanese girl",
      description: "Friendly massage practitioner",
      image: "images/nana.jpg",
      hoverImages: [
        "images/nana1.jpg",
        "images/nana2.jpg",
        "images/nana3.jpg",
        "images/nana4.jpg"
          ]

    },
    Amy: {
      name: "Amy",
      nationality: "Chinese",
      height: "165cm",
      weight: "57kg",
      age: 25,
      cup: "D",
      role: "Open minded friendly girl",
      description: "Friendly massage practitioner",
      image: "images/amy.jpg",
      hoverImages: [
        "images/amy1.jpg",
        "images/amy2.jpg",
        "images/amy3.jpg",
        "images/amy4.jpg"
          ]

          },
    Hazel: {
      name: "hazel",
      nationality: "Turkey mix Australian",
      height: "164 cm",
      weight: "58kg",
      age: 19,
      cup: "D",
      role: "Open minded friendly girl",
      description: "Friendly massage practitioner",
      image: "images/hazel.jpg",
      hoverImages: [
        "images/hazel1.jpg",
        "images/hazel2.jpg",
        "images/hazel3.jpg",
        "images/hazel4.jpg"
          ]

          },
    Mimi: {
      name: "mimi",
      nationality: "Thai",
      height: "170cm",
      weight: "56kg",
      age: 20,
      cup: "C",
      role: "Super model girl",
      description: "Open minded service",
      image: "images/mimi.jpg",
      hoverImages: [
        "images/mimi1.jpg",
        "images/mimi2.jpg",
        "images/mimi3.jpg",
        "images/mimi4.jpg"
          ]

    },
    Mira: {
      name: "Mira",
      nationality: "Vietnam",
      height: "165cm",
      weight: "48kg",
      age: 20,
      cup: "D",
      role: "Super Star girl",
      description: "Open minded service",
      image: "images/mira.jpg",
      hoverImages: [
        "images/mira1.jpg",
        "images/mira2.jpg",
        "images/mira3.jpg",
        "images/mira4.jpg"
          ]

    },
    Celine: {
      name: "celine",
      nationality: "Chinese",
      height: "170cm",
      weight: "55kg",
      age: 20,
      cup: "D",
      role: "Super model girl",
      description: "Open minded service",
      image: "images/celine.jpg",
      hoverImages: [
        "images/celine1.jpg",
        "images/celine2.jpg",
        "images/celine3.jpg",
        "images/celine4.jpg"
          ]

    },
    Ruby: {
      name: "ruby",
      nationality: "Chinese",
      height: "166 cm",
      weight: "44kg",
      age: 20,
      cup: "C",
      role: "Amazing Young girl",
      description: "Friendly massage practitioner",
      image: "images/ruby.jpg",
      hoverImages: [
        "images/ruby1.jpg",
        "images/ruby2.jpg",
        "images/ruby3.jpg",
        "images/ruby4.jpg"
          ]

    },
    Annie: {
      name: "Annie",
      nationality: "Chinese",
      height: "166 cm",
      weight: "49kg",
      age: 20,
      cup: "C",
      role: "Amazing Young girl",
      description: "Friendly massage practitioner",
      image: "images/annie.jpg",
      hoverImages: [
        "images/annie1.jpg",
        "images/annie2.jpg",
        "images/annie3.jpg",
        "images/annie4.jpg"
          ]

    },
    Emma: {
      name: "emma",
      nationality: "Chinese",
      height: "165 cm",
      weight: "46kg",
      age: 22,
      cup: "C",
      role: "More fun Chinese",
      description: "Friendly massage practitioner",
      image: "images/emma.jpg",
      hoverImages: [
        "images/emma1.jpg",
        "images/emma2.jpg",
        "images/emma3.jpg",
        "images/emma4.jpg"
          ]

    },

    kama: {
      name: "kama",
      nationality: "Spain",
      height: "167 cm",
      weight: "54kg",
      age: 25,
      cup: "C",
      role: "More fun Spain",
      description: "Friendly massage practitioner",
      image: "images/kama.jpg",
      hoverImages: [
        "images/kama1.jpg",
        "images/kama2.jpg",
        "images/kama3.jpg",
        "images/kama4.jpg"
          ]

    },
    Dolly: {
      name: "Dolly",
      nationality: "Nepal",
      height: "166 cm",
      weight: "44kg",
      age: 23,
      cup: "C",
      role: "Amazing Nepal girl",
      description: "Friendly massage practitioner",
      image: "images/dolly.jpg",
      hoverImages: [
        "images/dolly1.jpg",
        "images/dolly2.jpg",
        "images/dolly3.jpg",
        "images/dolly4.jpg"
          ]
    },
    Regina: {
      name: "Regina",
      nationality: "Colombian",
      height: "163 cm",
      weight: "56kg",
      age: 20,
      cup: "D",
      role: "Amazing Cute young Colombian girl",
      description: "Friendly massage practitioner",
      image: "images/regina.jpg",
      hoverImages: [
        "images/regina1.jpg",
        "images/regina2.jpg",
        "images/regina3.jpg",
        "images/regina4.jpg"
          ]

    },
    Sofia: {
      name: "Sofia",
      nationality: "Chinese",
      height: "166 cm",
      weight: "46kg",
      age: 25,
      cup: "C",
      role: "Amazing Chinese girl",
      description: "Friendly massage practitioner",
      image: "images/sofia.jpg",
      hoverImages: [
        "images/sofia1.jpg",
        "images/sofia2.jpg",
        "images/sofia3.jpg",
        "images/sofia4.jpg"
          ]

    },
    Didi: {
      name: "Didi",
      nationality: "Thai",
      height: "164 cm",
      weight: "44kg",
      age: 19,
      cup: "C",
      role: "Amazing Thai girl",
      description: "Friendly massage practitioner",
      image: "images/didi.jpg",
      hoverImages: [
        "images/didi1.jpg",
        "images/didi2.jpg",
        "images/didi3.jpg",
        "images/didi4.jpg",
        "images/didi5.jpg",
        "images/didi6.jpg"
          ]

    },
    Gigi: {
      name: "Gigi",
      nationality: "Singaporean",
      height: "167 cm",
      weight: "53kg",
      age: 22,
      cup: "D",
      role: "Amazing Singaporean girl",
      description: "Friendly massage practitioner",
      image: "images/gigi.jpg",
      hoverImages: [
        "images/gigi1.jpg",
        "images/gigi2.jpg"
       
          ]

     },
    Stella: {
      name: "Stella",
      nationality: "Chinese",
      height: "164 cm",
      weight: "46kg",
      age: 24,
      cup: "D",
      role: "Amazing Chinese girl",
      description: "More fun more palyful",
      image: "images/stella.jpg",
      hoverImages: [
        "images/stella1.jpg",
        "images/stella2.jpg"
       
          ]

    },
    Coco: {
      name: "Coco",
      nationality: "Chinese",
      height: "167 cm",
      weight: "56kg",
      age: 25,
      cup: "D",
      role: "Amazing Chinese girl",
      description: "Open minded service",
      image: "images/coco.jpg",
      hoverImages: [
        "images/coco1.jpg",
        "images/coco2.jpg"
       
          ]

    },
    Emily: {
      name: "Emily",
      nationality: "Chinese",
      height: "165 cm",
      weight: "50kg",
      age: 25,
      cup: "D",
      role: "Amazing NEW Chinese girl",
      description: "OPEN MINDED service",
      image: "images/emily.jpg",
      hoverImages: [
        "images/emily1.jpg",
        "images/emily2.jpg",
        "images/emily3.jpg",
        "images/emily4.jpg"
          ]

    },
    Selina: {
      name: "Selina",
      nationality: "Chinese",
      height: "164 cm",
      weight: "48 kg",
      age: 22,
      cup: "C",
      description: "Attractive Chinese beauty",
      image: "images/selina.jpg",
       hoverImages: [
        "images/selina1.jpg",
        "images/selina2.jpg",
        "images/selina3.jpg"
      ]
    }
  };

  // 每位女孩、每天都有独立时间。直接修改对应行的 morning 和 afternoon。
  // 如果当天没有某一个时段，请填写空字符串，例如：afternoon: ""。
  const weeklySchedule = {
    monday: [
      { name: "Stella", afternoon: "10:00 AM – 3:00 AM" },
      { name: "Mimi", morning: "10:00 AM – 9:00 PM" },
      { name: "Nina", morning: "10:00 AM – 10:00 PM" },
      { name: "Nana", morning: "10:00 AM – 3:00 AM" },
      { name: "Lucy", afternoon: "10:00 AM – 3:00 AM" },
      { name: "Regina", afternoon: "8:00 PM – 3:00 AM" }
    ],
    tuesday: [
      { name: "Didi", morning: "3:00 PM – 11:00 PM" },
      { name: "kama", morning: "12:00 PM – 3:00 AM" },
      { name: "Stella", afternoon: "10:00 AM – 3:00 AM" },
      { name: "Nina", morning: "10:00 AM – 10:00 PM" },
      { name: "Nana", morning: "10:00 AM – 3:00 AM" },
      { name: "Lucky", morning: "10:00 AM – 3:00 AM" },
      { name: "Regina", afternoon: "8:00 PM – 3:00 AM" }
      
    ],
    wednesday: [
      { name: "Regina", afternoon: "8:00 PM – 3:00 AM" },
      { name: "Didi", morning: "4:00 PM – 11:00 PM" },
      { name: "Gigi", afternoon: "12:00 PM – 10:00 PM" },
      { name: "Lucky", morning: "10:00 AM – 3:00 AM" },
      { name: "Nina", morning: "10:00 AM – 10:00 PM" },
      { name: "Nana", morning: "10:00 AM – 3:00 AM" },
      { name: "Andie", afternoon: "6:00 PM – 3:00 AM" }


   
    ],
    thursday: [
      { name: "Sarah", morning: "10:00 AM – 9:00 PM" },
      { name: "Gigi", morning: "12:00 PM – 10:00 PM" },
      { name: "Mia", morning: "11:00 AM – 7:00 PM" },
      { name: "Lucky", afternoon: "10:00 AM – 3:00 AM" },
      { name: "Nana", morning: "10:00 AM – 10:00 PM" },
      { name: "Regina", afternoon: "8:00 PM – 3:00 AM" },
      { name: "Andie", afternoon: "6:00 PM – 3:00 AM" }

     
    ],
    friday: [ 
      { name: "Emma", morning: "10:00 AM – 9:00 PM" },
      { name: "Gigi", morning: "4:00 PM – 10:00 PM" },
      { name: "Lucky", afternoon: "10:00 AM – 3:00 AM" },
      { name: "Nana", morning: "10:00 AM – 10:00 PM" },
      { name: "Nina", morning: "10:00 AM – 10:00 PM" },
      { name: "Lucy", afternoon: "10:00 AM – 3:00 AM" }
      
    ],
    saturday: [
      { name: "Wendy", morning: "12:00 PM – 8:00 PM" },
      { name: "Sofia", afternoon: "10:00 AM – 8:00 PM" },
      { name: "Sarah", morning: "4:00 PM – 10:00 PM" },
      { name: "Stella", afternoon: "10:00 AM – 3:00 AM" },
      { name: "Nina", morning: "10:00 AM – 10:00 PM" },
      { name: "Nana", morning: "10:00 AM – 3:00 AM" },
      { name: "Didi", morning: "4:00 PM – 11:00 PM" },
      { name: "Lucy", morning: "10:00 AM – 3:00 AM" }
      
      
    ],
    sunday: [
      { name: "Sarah", morning: "10:00 AM – 9:00 PM" },
      { name: "Gigi", morning: "12:00 PM – 10:00 PM" },
      { name: "Nina", morning: "10:00 AM – 10:00 PM" },
      { name: "Nana", morning: "10:00 AM – 10:00 PM" },
      { name: "Stella", afternoon: "10:00 AM – 3:00 AM" },
      { name: "Lucy", morning: "10:00 AM – 3:00 AM" }
      
      
     
    ]
  };

  const days = {};
  Object.entries(weeklySchedule).forEach(([day, shifts]) => {
    days[day] = shifts.map(shift => ({
      ...profiles[shift.name],
      workingHours: { morning: shift.morning, afternoon: shift.afternoon }
    }));
  });

  window.ROSTER_PROFILES = profiles;
  window.WEEKLY_ROSTER = {
    dateRange: "25th Dec– 3rd Jan 2027",
    address: "295 Liverpool Road, Ashfield NSW 2131",
    days
  };
})();
