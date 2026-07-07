// Menu content and media data extracted from the legacy app.

export const categoryOrder = ["starters", "mains", "desserts", "drinks"];

export const fallbackImages = {
      starters: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
      mains: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
      desserts: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
      drinks: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80"
    };

export const menuItems = [
      {
        id: "vinagrete-polvo",
        category: "starters",
        images: [
          "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj0y6RglPJ199osiJGBKUdOI5qGc9kpTK-AQ8QPM_hePAFjnBAkiauSUzXbokCgt8YNNLliXPNnucGtpp-dCrKaK6AlnLl_yEaj4yr7_Q0TcvN_pCHveM0Ue00zKqQWfwDU7vtsnThkwy1f/s1600-rw/ensalada-salpicon-pulpo.JPG",
          "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgYeqLp5X8r71ZkvNDvXPlykXyiaFAQShDdBkeiv2t2hHXrXNG5nTZQxlQ_yx2cLYwNniX1Hsb9F78TnR0_WUS_TmDvHkzZ5w58ane_T14glxEYpDVybhEqrmcBNXnP2c4dZNaxxMgEplms/s1600-rw/ensalada-pulpo-vinagreta.JPG",
          "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEirsMDWy9eSVh1TSvW1Iltg6dD3Vc8iMtt47g6vBSz3BwQCcmCCH3aUd_YCxivkOF65N8WD69_7vh8Lkl2PDwmIppCrquchn9neURilf52_Cyt_JAg6QbuUH5llIxl2vdlJk-Cd9U09oU_r/s1600-rw/salpicon-pulpo-receta.JPG"
        ],
        video: {
          type: "youtube",
          youtubeId: "a7xFkWAklBQ",
          youtubeUrl: "https://www.youtube.com/watch?v=a7xFkWAklBQ",
          poster: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj0y6RglPJ199osiJGBKUdOI5qGc9kpTK-AQ8QPM_hePAFjnBAkiauSUzXbokCgt8YNNLliXPNnucGtpp-dCrKaK6AlnLl_yEaj4yr7_Q0TcvN_pCHveM0Ue00zKqQWfwDU7vtsnThkwy1f/s1600-rw/ensalada-salpicon-pulpo.JPG"
        },
        priceUSD: 18,
        texts: {
          pt: {
            name: "Vinagrete de polvo",
            description: "Polvo macio em cubos, temperado com azeite, limão siciliano, tomate, cebola roxa, pimentões e ervas frescas.",
            pairing: "Espumante brut, vinho branco leve ou drink cítrico.",
            intolerance: "Contém frutos do mar. Sem glúten e sem lactose na receita original."
          },
          es: {
            name: "Vinagreta de pulpo",
            description: "Pulpo tierno en cubos, condimentado con aceite de oliva, limón siciliano, tomate, cebolla morada, pimientos y hierbas frescas.",
            pairing: "Espumante brut, vino blanco ligero o cóctel cítrico.",
            intolerance: "Contiene mariscos. Sin gluten y sin lactosa en la receta original."
          },
          de: {
            name: "Oktopus-Vinaigrette",
            description: "Zarter Oktopus in Würfeln mit Olivenöl, sizilianischer Zitrone, Tomate, roter Zwiebel, Paprika und frischen Kräutern.",
            pairing: "Brut-Sekt, leichter Weißwein oder ein Zitrusdrink.",
            intolerance: "Enthält Meeresfrüchte. Im Originalrezept gluten- und laktosefrei."
          }
        },
        ingredients: {
          pt: {
            Polvo: "Polvo cozido lentamente até ficar macio e depois temperado frio para absorver bem os sabores.",
            "Limão siciliano": "Traz acidez elegante e frescor ao prato.",
            "Cebola roxa": "Usada em pequena quantidade para dar crocância e perfume. Pode ser retirada na observação do pedido."
          },
          es: {
            Pulpo: "Pulpo cocido lentamente hasta quedar tierno y luego condimentado frío para absorber mejor los sabores.",
            "Limón siciliano": "Aporta acidez elegante y frescura al plato.",
            "Cebolla morada": "Usada en pequeña cantidad para dar textura y aroma. Puede retirarse en la observación del pedido."
          },
          de: {
            Oktopus: "Langsam gegarter Oktopus, zart serviert und kalt mariniert, damit er die Aromen aufnimmt.",
            Zitrone: "Bringt elegante Säure und Frische.",
            "Rote Zwiebel": "In kleiner Menge für Knackigkeit und Aroma. Kann im Bestellhinweis entfernt werden."
          }
        }
      },
      {
        id: "wagyu-aligot-shimeji",
        category: "mains",
        images: [
          "https://producteurslaitiersducanada.ca/sites/default/files/styles/recipe_image/public/image_file_browser/conso_recipe/2022/Steak.jpg.jpeg?itok=sbVAparp",
          "https://www.tudogostoso.com.br/uploads/recipes/2010/09/22/102540-original.jpg",
          "https://receitas.band.com.br/wp-content/uploads/2026/03/cordeiro-com-aligot-e-cogumelos.jpg"
        ],
        video: {
          type: "youtube",
          youtubeId: "NfHPEynXlLM",
          youtubeUrl: "https://www.youtube.com/watch?v=NfHPEynXlLM",
          poster: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80"
        },
        priceUSD: 42,
        texts: {
          pt: {
            name: "Wagyu mal passado com aligot e shimeji",
            description: "Wagyu grelhado mal passado, cortado em filés, servido com aligot cremoso e shimeji salteado na manteiga.",
            pairing: "Vinho tinto encorpado, como Malbec, Cabernet Sauvignon ou Syrah.",
            intolerance: "Contém leite e manteiga no aligot. Sem glúten na receita original."
          },
          es: {
            name: "Wagyu jugoso con aligot y shimeji",
            description: "Wagyu a la parrilla en punto jugoso, cortado en filetes, servido con aligot cremoso y shimeji salteado en mantequilla.",
            pairing: "Vino tinto con cuerpo, como Malbec, Cabernet Sauvignon o Syrah.",
            intolerance: "Contiene leche y mantequilla en el aligot. Sin gluten en la receta original."
          },
          de: {
            name: "Rosa gebratenes Wagyu mit Aligot und Shimeji",
            description: "Rosa gegrilltes Wagyu in Scheiben, serviert mit cremigem Aligot und in Butter sautierten Shimeji-Pilzen.",
            pairing: "Kräftiger Rotwein, zum Beispiel Malbec, Cabernet Sauvignon oder Syrah.",
            intolerance: "Enthält Milch und Butter im Aligot. Im Originalrezept glutenfrei."
          }
        },
        ingredients: {
          pt: {
            Wagyu: "Carne nobre de alto marmoreio, selada em alta temperatura e servida mal passada para preservar suculência.",
            Aligot: "Purê elástico e cremoso feito com batata, queijo e manteiga.",
            Shimeji: "Cogumelo salteado na manteiga, finalizado com ervas e toque de sal."
          },
          es: {
            Wagyu: "Carne noble de alto marmoleado, sellada a alta temperatura y servida jugosa para preservar suavidad.",
            Aligot: "Puré elástico y cremoso hecho con papa, queso y mantequilla.",
            Shimeji: "Hongo salteado en mantequilla, terminado con hierbas y un toque de sal."
          },
          de: {
            Wagyu: "Edles, stark marmoriertes Fleisch, heiß angebraten und rosa serviert, damit es saftig bleibt.",
            Aligot: "Elastisches, cremiges Kartoffelpüree mit Käse und Butter.",
            Shimeji: "In Butter sautierte Pilze, mit Kräutern und etwas Salz verfeinert."
          }
        }
      },
      {
        id: "cheesecake-frutas-vermelhas",
        category: "desserts",
        images: [
          "https://ezine.bg/files/lib/600x350/cheesecake-gorski-plod4.webp",
          "https://ezine.bg/files/lib/600x350/cheesecake-gorski-plod2.webp",
          "https://ezine.bg/files/lib/600x350/cheesecake-gorski-plod3.webp"
        ],
        video: {
          type: "youtube",
          youtubeId: "EifmsCNrmEU",
          youtubeUrl: "https://www.youtube.com/watch?v=EifmsCNrmEU",
          poster: "https://ezine.bg/files/lib/600x350/cheesecake-gorski-plod4.webp"
        },
        priceUSD: 14,
        texts: {
          pt: {
            name: "Cheesecake de frutas vermelhas",
            description: "Cheesecake cremoso com base crocante, calda artesanal de frutas vermelhas e toque cítrico.",
            pairing: "Vinho de sobremesa ou café espresso.",
            intolerance: "Contém glúten, leite e ovos."
          },
          es: {
            name: "Cheesecake de frutos rojos",
            description: "Cheesecake cremoso con base crocante, salsa artesanal de frutos rojos y toque cítrico.",
            pairing: "Vino de postre o café espresso.",
            intolerance: "Contiene gluten, leche y huevos."
          },
          de: {
            name: "Käsekuchen mit roten Früchten",
            description: "Cremiger Käsekuchen mit knusprigem Boden, hausgemachter roter Fruchtsauce und Zitrusnote.",
            pairing: "Dessertwein oder Espresso.",
            intolerance: "Enthält Gluten, Milch und Eier."
          }
        },
        ingredients: {
          pt: {
            Creamcheese: "Base cremosa feita com queijo fresco, açúcar e ovos.",
            "Frutas vermelhas": "Morangos, amoras e framboesas reduzidas lentamente até formar uma calda intensa."
          },
          es: {
            "Queso crema": "Base cremosa hecha con queso fresco, azúcar y huevos.",
            "Frutos rojos": "Fresas, moras y frambuesas reducidas lentamente hasta formar una salsa intensa."
          },
          de: {
            Frischkäse: "Cremige Basis aus Frischkäse, Zucker und Eiern.",
            "Rote Früchte": "Erdbeeren, Brombeeren und Himbeeren, langsam zu einer intensiven Sauce reduziert."
          }
        }
      },
      {
        id: "drink-citrico-casa",
        category: "drinks",
        images: [
          "https://www.simplyrecipes.com/thmb/COCl5Ovxzk5bbdPBmblc9p3c1AU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2017__06__mojito-vertical-a-1800-51e66b7f72bc49e2a82c5d2ef48b8825.jpg",
          "https://www.simplyrecipes.com/thmb/YfNx1Z5LN-0VnueLww8ESakxozU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2017__06__mojito-horiz-a-1800-fe577b701d6c4f8cbe8e33098481c1e5.jpg",
          "https://images.unsplash.com/photo-1621873493371-933112aeb2f5?auto=format&fit=crop&w=900&q=80"
        ],
        video: {
          type: "youtube",
          youtubeId: "l4cFoJFsn2E",
          youtubeUrl: "https://www.youtube.com/watch?v=l4cFoJFsn2E",
          poster: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80"
        },
        priceUSD: 9,
        texts: {
          pt: {
            name: "Drink cítrico da casa",
            description: "Bebida refrescante com limão siciliano, hortelã, água com gás e xarope artesanal.",
            pairing: "Combina com entradas leves, frutos do mar e pratos cítricos.",
            intolerance: "Sem lactose e sem glúten. Pode conter açúcar."
          },
          es: {
            name: "Cóctel cítrico de la casa",
            description: "Bebida refrescante con limón siciliano, menta, agua con gas y jarabe artesanal.",
            pairing: "Combina con entradas ligeras, mariscos y platos cítricos.",
            intolerance: "Sin lactosa y sin gluten. Puede contener azúcar."
          },
          de: {
            name: "Hausgemachter Zitrusdrink",
            description: "Erfrischendes Getränk mit sizilianischer Zitrone, Minze, Sprudelwasser und hausgemachtem Sirup.",
            pairing: "Passt zu leichten Vorspeisen, Meeresfrüchten und zitrischen Gerichten.",
            intolerance: "Laktosefrei und glutenfrei. Kann Zucker enthalten."
          }
        },
        ingredients: {
          pt: {
            "Limão siciliano": "Fruta cítrica aromática, usada para trazer acidez elegante.",
            Hortelã: "Erva fresca macerada suavemente para liberar perfume sem amargar."
          },
          es: {
            "Limón siciliano": "Fruta cítrica aromática usada para aportar acidez elegante.",
            Menta: "Hierba fresca suavemente machacada para liberar aroma sin amargar."
          },
          de: {
            Zitrone: "Aromatische Zitrusfrucht für elegante Säure.",
            Minze: "Frisches Kraut, sanft zerdrückt, damit das Aroma frei wird."
          }
        }
      }

      ,
      {
        id: "ostras-limao-caviar",
        category: "starters",
        images: [
          "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=900&q=80"
        ],
        video: {
          type: "youtube",
          youtubeId: "sIBbpHhJk80",
          youtubeUrl: "https://www.youtube.com/watch?v=sIBbpHhJk80",
          poster: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=900&q=80"
        },
        priceUSD: 22,
        texts: {
          pt: {
            name: "Ostras com limão siciliano e caviar",
            description: "Ostras frescas servidas sobre gelo, finalizadas com limão siciliano, azeite delicado, ervas frescas e toque de caviar.",
            pairing: "Champagne brut, espumante nature ou vinho branco mineral.",
            intolerance: "Contém frutos do mar. Sem glúten e sem lactose na receita original."
          },
          es: {
            name: "Ostras con limón siciliano y caviar",
            description: "Ostras frescas servidas sobre hielo, terminadas con limón siciliano, aceite delicado, hierbas frescas y toque de caviar.",
            pairing: "Champagne brut, espumante nature o vino blanco mineral.",
            intolerance: "Contiene mariscos. Sin gluten y sin lactosa en la receta original."
          },
          de: {
            name: "Austern mit sizilianischer Zitrone und Kaviar",
            description: "Frische Austern auf Eis, verfeinert mit sizilianischer Zitrone, feinem Öl, frischen Kräutern und etwas Kaviar.",
            pairing: "Brut-Champagner, Nature-Sekt oder mineralischer Weißwein.",
            intolerance: "Enthält Meeresfrüchte. Im Originalrezept gluten- und laktosefrei."
          }
        },
        ingredients: {
          pt: {
            Ostras: "Ostras frescas, servidas frias para preservar sabor marinho e textura delicada.",
            "Limão siciliano": "Traz acidez perfumada e limpa o paladar.",
            Caviar: "Finalização sofisticada, levemente salgada, que intensifica o sabor do mar."
          },
          es: {
            Ostras: "Ostras frescas, servidas frías para preservar sabor marino y textura delicada.",
            "Limón siciliano": "Aporta acidez aromática y limpia el paladar.",
            Caviar: "Terminación sofisticada, ligeramente salada, que intensifica el sabor del mar."
          },
          de: {
            Austern: "Frische Austern, kalt serviert, um Meeresaroma und feine Textur zu bewahren.",
            Zitrone: "Bringt duftende Säure und reinigt den Gaumen.",
            Kaviar: "Edle, leicht salzige Verfeinerung, die das Meeresaroma verstärkt."
          }
        }
      },
      {
        id: "risoto-camarao-limao",
        category: "mains",
        images: [
          "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=900&q=80"
        ],
        video: {
          type: "youtube",
          youtubeId: "dRgP0wQa5zE",
          youtubeUrl: "https://www.youtube.com/watch?v=dRgP0wQa5zE",
          poster: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80"
        },
        priceUSD: 36,
        texts: {
          pt: {
            name: "Risoto de camarão com limão siciliano",
            description: "Risoto cremoso de camarões grelhados, finalizado com limão siciliano, parmesão, ervas frescas e azeite aromático.",
            pairing: "Vinho branco encorpado, Chardonnay leve ou Sauvignon Blanc.",
            intolerance: "Contém crustáceos, leite e queijo. Sem glúten na receita original."
          },
          es: {
            name: "Risotto de camarón con limón siciliano",
            description: "Risotto cremoso con camarones a la parrilla, terminado con limón siciliano, parmesano, hierbas frescas y aceite aromático.",
            pairing: "Vino blanco con cuerpo, Chardonnay ligero o Sauvignon Blanc.",
            intolerance: "Contiene crustáceos, leche y queso. Sin gluten en la receta original."
          },
          de: {
            name: "Garnelen-Risotto mit sizilianischer Zitrone",
            description: "Cremiges Risotto mit gegrillten Garnelen, sizilianischer Zitrone, Parmesan, frischen Kräutern und aromatischem Öl.",
            pairing: "Kräftiger Weißwein, leichter Chardonnay oder Sauvignon Blanc.",
            intolerance: "Enthält Krebstiere, Milch und Käse. Im Originalrezept glutenfrei."
          }
        },
        ingredients: {
          pt: {
            Camarão: "Camarões grelhados rapidamente para manter textura firme e sabor adocicado.",
            Arbóreo: "Arroz italiano rico em amido, responsável pela cremosidade do risoto.",
            Parmesão: "Queijo curado que traz profundidade, salinidade e cremosidade ao prato."
          },
          es: {
            Camarón: "Camarones sellados rápidamente para mantener textura firme y sabor dulce.",
            Arbóreo: "Arroz italiano rico en almidón, responsable de la cremosidad del risotto.",
            Parmesano: "Queso curado que aporta profundidad, salinidad y cremosidad al plato."
          },
          de: {
            Garnelen: "Kurz gegrillte Garnelen, damit sie fest und leicht süßlich bleiben.",
            Arborio: "Italienischer Reis mit viel Stärke, verantwortlich für die Cremigkeit.",
            Parmesan: "Gereifter Käse, der Tiefe, Salz und Cremigkeit bringt."
          }
        }
      },
      {
        id: "tiramisu-cafe-cacau",
        category: "desserts",
        images: [
          "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80"
        ],
        video: {
          type: "youtube",
          youtubeId: "g5vocQGsxTo",
          youtubeUrl: "https://www.youtube.com/watch?v=g5vocQGsxTo",
          poster: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80"
        },
        priceUSD: 13,
        texts: {
          pt: {
            name: "Tiramisù clássico",
            description: "Sobremesa italiana com creme de mascarpone, biscoitos embebidos em café espresso e finalização de cacau amargo.",
            pairing: "Café espresso, vinho de sobremesa ou licor de amêndoas.",
            intolerance: "Contém glúten, leite e ovos. Pode conter álcool na receita tradicional."
          },
          es: {
            name: "Tiramisú clásico",
            description: "Postre italiano con crema de mascarpone, bizcochos humedecidos en café espresso y cacao amargo.",
            pairing: "Café espresso, vino de postre o licor de almendras.",
            intolerance: "Contiene gluten, leche y huevos. Puede contener alcohol en la receta tradicional."
          },
          de: {
            name: "Klassisches Tiramisù",
            description: "Italienisches Dessert mit Mascarponecreme, in Espresso getränkten Biskuits und bitterem Kakao.",
            pairing: "Espresso, Dessertwein oder Mandellikör.",
            intolerance: "Enthält Gluten, Milch und Eier. Kann in der traditionellen Rezeptur Alkohol enthalten."
          }
        },
        ingredients: {
          pt: {
            Mascarpone: "Queijo cremoso italiano que dá textura leve e aveludada.",
            Espresso: "Café intenso que equilibra a doçura e traz aroma marcante.",
            Cacau: "Finalização amarga que contrasta com o creme doce."
          },
          es: {
            Mascarpone: "Queso cremoso italiano que aporta textura ligera y aterciopelada.",
            Espresso: "Café intenso que equilibra el dulzor y aporta aroma.",
            Cacao: "Terminación amarga que contrasta con la crema dulce."
          },
          de: {
            Mascarpone: "Italienischer Frischkäse, der eine leichte, samtige Textur gibt.",
            Espresso: "Intensiver Kaffee, der Süße ausgleicht und Aroma bringt.",
            Kakao: "Bittere Veredelung als Kontrast zur süßen Creme."
          }
        }
      },
      {
        id: "spritz-maracuja",
        category: "drinks",
        images: [
          "https://images.unsplash.com/photo-1560508179-b2c9a3f8e92b?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
          "https://images.unsplash.com/photo-1605270012917-bf157c5a9541?auto=format&fit=crop&w=900&q=80"
        ],
        video: {
          type: "youtube",
          youtubeId: "vwet5ekTgTk",
          youtubeUrl: "https://www.youtube.com/watch?v=vwet5ekTgTk",
          poster: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80"
        },
        priceUSD: 11,
        texts: {
          pt: {
            name: "Spritz de maracujá",
            description: "Drink leve e tropical com maracujá, espumante, água com gás, hortelã e finalização cítrica.",
            pairing: "Combina com entradas frias, frutos do mar e sobremesas leves.",
            intolerance: "Sem lactose e sem glúten. Pode conter álcool e açúcar."
          },
          es: {
            name: "Spritz de maracuyá",
            description: "Cóctel ligero y tropical con maracuyá, espumante, agua con gas, menta y toque cítrico.",
            pairing: "Combina con entradas frías, mariscos y postres ligeros.",
            intolerance: "Sin lactosa y sin gluten. Puede contener alcohol y azúcar."
          },
          de: {
            name: "Maracuja-Spritz",
            description: "Leichter, tropischer Drink mit Maracuja, Sekt, Sprudelwasser, Minze und Zitrusnote.",
            pairing: "Passt zu kalten Vorspeisen, Meeresfrüchten und leichten Desserts.",
            intolerance: "Laktosefrei und glutenfrei. Kann Alkohol und Zucker enthalten."
          }
        },
        ingredients: {
          pt: {
            Maracujá: "Fruta tropical de acidez marcante, usada para dar perfume e frescor.",
            Espumante: "Base leve e borbulhante que deixa o drink elegante.",
            Hortelã: "Erva aromática usada para trazer frescor ao final."
          },
          es: {
            Maracuyá: "Fruta tropical de acidez marcada, usada para aportar aroma y frescura.",
            Espumante: "Base ligera y burbujeante que vuelve el cóctel elegante.",
            Menta: "Hierba aromática usada para aportar frescura al final."
          },
          de: {
            Maracuja: "Tropische Frucht mit deutlicher Säure, für Duft und Frische.",
            Sekt: "Leichte, prickelnde Basis, die den Drink elegant macht.",
            Minze: "Aromatisches Kraut für Frische im Abgang."
          }
        }
      }

    ];

export const englishMenuCopy = {
      "vinagrete-polvo": {
        text: { name: "Octopus vinaigrette", description: "Tender diced octopus seasoned with olive oil, Sicilian lemon, tomato, red onion, peppers and fresh herbs.", pairing: "Brut sparkling wine, light white wine or a citrus cocktail.", intolerance: "Contains seafood. Gluten-free and lactose-free in the original recipe." },
        ingredients: { Octopus: "Slow-cooked until tender, then chilled and seasoned so it absorbs the flavors.", "Sicilian lemon": "Adds elegant acidity and freshness.", "Red onion": "Used in a small amount for crunch and aroma. It can be removed in the order note." }
      },
      "wagyu-aligot-shimeji": {
        text: { name: "Rare wagyu with aligot and shimeji", description: "Rare grilled wagyu, sliced into fillets, served with creamy aligot and butter-sauteed shimeji.", pairing: "Full-bodied red wine such as Malbec, Cabernet Sauvignon or Syrah.", intolerance: "Contains milk and butter in the aligot. Gluten-free in the original recipe." },
        ingredients: { Wagyu: "Premium highly marbled beef, seared at high heat and served rare to preserve juiciness.", Aligot: "Elastic and creamy potato puree made with cheese and butter.", Shimeji: "Mushrooms sauteed in butter, finished with herbs and a touch of salt." }
      },
      "cheesecake-frutas-vermelhas": {
        text: { name: "Red berry cheesecake", description: "Creamy cheesecake with a crisp base, handmade red berry sauce and a citrus touch.", pairing: "Dessert wine or espresso.", intolerance: "Contains gluten, milk and eggs." },
        ingredients: { "Cream cheese": "Creamy base made with fresh cheese, sugar and eggs.", "Red berries": "Strawberries, blackberries and raspberries slowly reduced into an intense sauce." }
      },
      "drink-citrico-casa": {
        text: { name: "House citrus drink", description: "Refreshing drink with Sicilian lemon, mint, sparkling water and handmade syrup.", pairing: "Pairs with light starters, seafood and citrus-forward dishes.", intolerance: "Lactose-free and gluten-free. May contain sugar." },
        ingredients: { "Sicilian lemon": "Aromatic citrus fruit used to bring elegant acidity.", Mint: "Fresh herb gently muddled to release aroma without bitterness." }
      },
      "ostras-limao-caviar": {
        text: { name: "Oysters with Sicilian lemon and caviar", description: "Fresh oysters served over ice, finished with Sicilian lemon, delicate olive oil, fresh herbs and a touch of caviar.", pairing: "Brut Champagne, nature sparkling wine or mineral white wine.", intolerance: "Contains seafood. Gluten-free and lactose-free in the original recipe." },
        ingredients: { Oysters: "Fresh oysters served cold to preserve their ocean flavor and delicate texture.", "Sicilian lemon": "Adds fragrant acidity and cleanses the palate.", Caviar: "A refined, lightly salty finish that intensifies the taste of the sea." }
      },
      "risoto-camarao-limao": {
        text: { name: "Shrimp risotto with Sicilian lemon", description: "Creamy risotto with grilled shrimp, finished with Sicilian lemon, Parmesan, fresh herbs and aromatic olive oil.", pairing: "Fuller white wine, light Chardonnay or Sauvignon Blanc.", intolerance: "Contains shellfish, milk and cheese. Gluten-free in the original recipe." },
        ingredients: { Shrimp: "Quickly grilled shrimp to keep a firm texture and sweet flavor.", Arborio: "Italian rice rich in starch, responsible for the risotto's creaminess.", Parmesan: "Aged cheese that adds depth, salinity and creaminess." }
      },
      "tiramisu-cafe-cacau": {
        text: { name: "Classic tiramisu", description: "Italian dessert with mascarpone cream, biscuits soaked in espresso and a bitter cocoa finish.", pairing: "Espresso, dessert wine or almond liqueur.", intolerance: "Contains gluten, milk and eggs. The traditional recipe may contain alcohol." },
        ingredients: { Mascarpone: "Italian creamy cheese that gives a light, velvety texture.", Espresso: "Intense coffee that balances sweetness and brings a distinctive aroma.", Cocoa: "Bitter finish that contrasts with the sweet cream." }
      },
      "spritz-maracuja": {
        text: { name: "Passion fruit spritz", description: "Light tropical drink with passion fruit, sparkling wine, sparkling water, mint and a citrus finish.", pairing: "Pairs with cold starters, seafood and light desserts.", intolerance: "Lactose-free and gluten-free. May contain alcohol and sugar." },
        ingredients: { "Passion fruit": "Tropical fruit with bright acidity, used for aroma and freshness.", "Sparkling wine": "Light bubbly base that makes the drink elegant.", Mint: "Aromatic herb used to bring freshness to the finish." }
      }
    };

export const frenchMenuCopy = {
      "vinagrete-polvo": {
        text: { name: "Vinaigrette de poulpe", description: "Poulpe tendre en cubes, assaisonne avec huile d'olive, citron sicilien, tomate, oignon rouge, poivrons et herbes fraiches.", pairing: "Vin mousseux brut, vin blanc leger ou cocktail aux agrumes.", intolerance: "Contient des fruits de mer. Sans gluten et sans lactose dans la recette originale." },
        ingredients: { Poulpe: "Cuit lentement jusqu'a devenir tendre, puis assaisonne froid pour absorber les saveurs.", "Citron sicilien": "Apporte une acidite elegante et de la fraicheur.", "Oignon rouge": "Utilise en petite quantite pour le croquant et le parfum. Peut etre retire dans l'observation de commande." }
      },
      "wagyu-aligot-shimeji": {
        text: { name: "Wagyu saignant avec aligot et shimeji", description: "Wagyu grille saignant, tranche en filets, servi avec un aligot cremeux et des shimeji sautes au beurre.", pairing: "Vin rouge corse, comme Malbec, Cabernet Sauvignon ou Syrah.", intolerance: "Contient du lait et du beurre dans l'aligot. Sans gluten dans la recette originale." },
        ingredients: { Wagyu: "Boeuf premium tres persille, saisi a feu vif et servi saignant pour garder son jus.", Aligot: "Puree de pommes de terre elastique et cremeuse preparee avec fromage et beurre.", Shimeji: "Champignons sautes au beurre, finis avec herbes et une touche de sel." }
      },
      "cheesecake-frutas-vermelhas": {
        text: { name: "Cheesecake aux fruits rouges", description: "Cheesecake cremeux avec base croustillante, coulis artisanal de fruits rouges et touche d'agrumes.", pairing: "Vin de dessert ou espresso.", intolerance: "Contient gluten, lait et oeufs." },
        ingredients: { "Cream cheese": "Base cremeuse faite avec fromage frais, sucre et oeufs.", "Fruits rouges": "Fraises, mures et framboises reduites lentement en sauce intense." }
      },
      "drink-citrico-casa": {
        text: { name: "Cocktail agrumes maison", description: "Boisson rafraichissante avec citron sicilien, menthe, eau petillante et sirop artisanal.", pairing: "S'accorde avec les entrees legeres, les fruits de mer et les plats aux agrumes.", intolerance: "Sans lactose et sans gluten. Peut contenir du sucre." },
        ingredients: { "Citron sicilien": "Agrume aromatique qui apporte une acidite elegante.", Menthe: "Herbe fraiche legerement pilee pour liberer son parfum sans amertume." }
      },
      "ostras-limao-caviar": {
        text: { name: "Huitres au citron sicilien et caviar", description: "Huitres fraiches servies sur glace, finies avec citron sicilien, huile d'olive delicate, herbes fraiches et une touche de caviar.", pairing: "Champagne brut, vin mousseux nature ou vin blanc mineral.", intolerance: "Contient des fruits de mer. Sans gluten et sans lactose dans la recette originale." },
        ingredients: { Huitres: "Huitres fraiches servies froides pour conserver leur gout marin et leur texture delicate.", "Citron sicilien": "Apporte une acidite parfumee et nettoie le palais.", Caviar: "Finition raffinee, legerement salee, qui intensifie le gout de la mer." }
      },
      "risoto-camarao-limao": {
        text: { name: "Risotto de crevettes au citron sicilien", description: "Risotto cremeux avec crevettes grillees, fini au citron sicilien, parmesan, herbes fraiches et huile aromatique.", pairing: "Vin blanc plus ample, Chardonnay leger ou Sauvignon Blanc.", intolerance: "Contient crustaces, lait et fromage. Sans gluten dans la recette originale." },
        ingredients: { Crevettes: "Crevettes rapidement grillees pour garder une texture ferme et une saveur douce.", Arborio: "Riz italien riche en amidon, responsable du cremeux du risotto.", Parmesan: "Fromage affine qui apporte profondeur, salinite et onctuosite." }
      },
      "tiramisu-cafe-cacau": {
        text: { name: "Tiramisu classique", description: "Dessert italien avec creme de mascarpone, biscuits imbibes d'espresso et finition au cacao amer.", pairing: "Espresso, vin de dessert ou liqueur d'amande.", intolerance: "Contient gluten, lait et oeufs. La recette traditionnelle peut contenir de l'alcool." },
        ingredients: { Mascarpone: "Fromage cremeux italien qui donne une texture legere et veloutee.", Espresso: "Cafe intense qui equilibre la douceur et apporte un parfum marque.", Cacao: "Finition amere qui contraste avec la creme sucree." }
      },
      "spritz-maracuja": {
        text: { name: "Spritz au fruit de la passion", description: "Cocktail tropical leger avec fruit de la passion, vin mousseux, eau petillante, menthe et finale aux agrumes.", pairing: "S'accorde avec les entrees froides, les fruits de mer et les desserts legers.", intolerance: "Sans lactose et sans gluten. Peut contenir alcool et sucre." },
        ingredients: { "Fruit de la passion": "Fruit tropical a l'acidite vive, utilise pour le parfum et la fraicheur.", "Vin mousseux": "Base legere et petillante qui rend le cocktail elegant.", Menthe: "Herbe aromatique utilisee pour apporter de la fraicheur en finale." }
      }
    };

export const italianMenuCopy = {
      "vinagrete-polvo": {
        text: { name: "Vinaigrette di polpo", description: "Polpo tenero tagliato a cubetti e condito con olio d'oliva, limone siciliano, pomodoro, cipolla rossa, peperoni ed erbe fresche.", pairing: "Spumante brut, vino bianco leggero o cocktail agrumato.", intolerance: "Contiene frutti di mare. Senza glutine e senza lattosio nella ricetta originale." },
        ingredients: { Polpo: "Cotto lentamente fino a diventare tenero, poi raffreddato e condito per assorbire meglio i sapori.", "Limone siciliano": "Aggiunge acidita elegante e freschezza.", "Cipolla rossa": "Usata in piccola quantita per croccantezza e aroma. Puo essere rimossa nella nota dell'ordine." }
      },
      "wagyu-aligot-shimeji": {
        text: { name: "Wagyu al sangue con aligot e shimeji", description: "Wagyu grigliato al sangue, tagliato a fette, servito con aligot cremoso e shimeji saltati al burro.", pairing: "Vino rosso corposo, come Malbec, Cabernet Sauvignon o Syrah.", intolerance: "Contiene latte e burro nell'aligot. Senza glutine nella ricetta originale." },
        ingredients: { Wagyu: "Carne pregiata con alta marezzatura, sigillata ad alta temperatura e servita al sangue per preservarne la succosita.", Aligot: "Purea elastica e cremosa preparata con patate, formaggio e burro.", Shimeji: "Funghi saltati al burro, rifiniti con erbe e un tocco di sale." }
      },
      "cheesecake-frutas-vermelhas": {
        text: { name: "Cheesecake ai frutti rossi", description: "Cheesecake cremosa con base croccante, salsa artigianale ai frutti rossi e un tocco agrumato.", pairing: "Vino da dessert o espresso.", intolerance: "Contiene glutine, latte e uova." },
        ingredients: { "Crema di formaggio": "Base cremosa che dona struttura e morbidezza al dessert.", "Frutti rossi": "Salsa artigianale dal profilo acidulo e aromatico.", Biscotto: "Base croccante che crea contrasto con la crema." }
      },
      "drink-citrico-casa": {
        text: { name: "Drink agrumato della casa", description: "Drink rinfrescante con limone siciliano, menta, acqua frizzante e sciroppo artigianale.", pairing: "Si abbina ad antipasti leggeri, frutti di mare e piatti agrumati.", intolerance: "Senza lattosio e senza glutine. Puo contenere zucchero." },
        ingredients: { "Limone siciliano": "Frutto agrumato aromatico, usato per portare acidita elegante.", Menta: "Erba fresca pestata delicatamente per sprigionare profumo senza diventare amara." }
      },
      "ostras-limao-caviar": {
        text: { name: "Ostriche con limone siciliano e caviale", description: "Ostriche fresche servite su ghiaccio, rifinite con limone siciliano, olio d'oliva delicato, erbe fresche e un tocco di caviale.", pairing: "Champagne brut, spumante nature o vino bianco minerale.", intolerance: "Contiene frutti di mare. Senza glutine e senza lattosio nella ricetta originale." },
        ingredients: { Ostriche: "Servite fredde per preservare freschezza, salinita e consistenza delicata.", "Limone siciliano": "Aggiunge acidita pulita e profumo agrumato.", Caviale: "Tocco iodato e lussuoso che intensifica il sapore del mare." }
      },
      "risoto-camarao-limao": {
        text: { name: "Risotto ai gamberi con limone siciliano", description: "Risotto cremoso con gamberi grigliati, rifinito con limone siciliano, parmigiano, erbe fresche e olio aromatico.", pairing: "Vino bianco piu strutturato, Chardonnay leggero o Sauvignon Blanc.", intolerance: "Contiene crostacei, latte e formaggio. Senza glutine nella ricetta originale." },
        ingredients: { Gamberi: "Grigliati rapidamente per mantenere consistenza succosa e sapore dolce.", "Riso arborio": "Riso ricco di amido, ideale per una texture cremosa.", Parmigiano: "Aggiunge sapidita e profondita al risotto." }
      },
      "tiramisu-cafe-cacau": {
        text: { name: "Tiramisù classico", description: "Dessert italiano con crema al mascarpone, biscotti imbevuti di espresso e finitura al cacao amaro.", pairing: "Espresso, vino da dessert o liquore alle mandorle.", intolerance: "Contiene glutine, latte e uova. La ricetta tradizionale puo contenere alcol." },
        ingredients: { Mascarpone: "Formaggio cremoso italiano che dona una consistenza leggera e vellutata.", Espresso: "Caffe intenso che bilancia la dolcezza e aggiunge aroma marcato.", Cacao: "Finitura amara che contrasta con la crema dolce." }
      },
      "spritz-maracuja": {
        text: { name: "Spritz al frutto della passione", description: "Cocktail tropicale leggero con frutto della passione, spumante, acqua frizzante, menta e finale agrumato.", pairing: "Si abbina ad antipasti freddi, frutti di mare e dessert leggeri.", intolerance: "Senza lattosio e senza glutine. Puo contenere alcol e zucchero." },
        ingredients: { "Frutto della passione": "Frutto tropicale dalla vivace acidita, usato per profumo e freschezza.", Spumante: "Base leggera e frizzante che rende il cocktail elegante.", Menta: "Erba aromatica usata per aggiungere freschezza nel finale." }
      }
    };

export const generatedMenuCopies = {
          "ru": {
                "vinagrete-polvo": {
                      "text": {
                            "name": "Винегрет из осьминога",
                            "description": "Нежный нарезанный кубиками осьминог, заправленный оливковым маслом, сицилийским лимоном, помидорами, красным луком, перцем и свежей зеленью.",
                            "pairing": "Игристое вино брют, легкое белое вино или цитрусовый коктейль.",
                            "intolerance": "Содержит морепродукты. Без глютена и без лактозы в оригинальной рецептуре."
                      },
                      "ingredients": {
                            "Осьминог": "Медленно готовят до готовности, затем охлаждают и приправляют, чтобы он впитал ароматы.",
                            "Сицилийский лимон": "Добавляет элегантную кислотность и свежесть.",
                            "Красный лук": "Используется в небольшом количестве для хруста и аромата. Его можно удалить в примечании к заказу."
                      }
                },
                "wagyu-aligot-shimeji": {
                      "text": {
                            "name": "Редкая вагю с алиготом и симэдзи",
                            "description": "Редкая вагю, приготовленная на гриле, нарезанная филе, подается со сливочным алиго и обжаренным в сливочном масле симэдзи.",
                            "pairing": "Полнотелое красное вино, такое как Мальбек, Каберне Совиньон или Сира.",
                            "intolerance": "В алиготе содержится молоко и масло. Без глютена в оригинальном рецепте."
                      },
                      "ingredients": {
                            "Вагю": "Мраморная говядина премиум-класса, обжаренная на сильном огне и подаваемая редко, чтобы сохранить сочность.",
                            "Алигот": "Эластичное сливочное картофельное пюре с сыром и сливочным маслом.",
                            "Симеджи": "Грибы, обжаренные на сливочном масле, с добавлением трав и небольшим количеством соли."
                      }
                },
                "cheesecake-frutas-vermelhas": {
                      "text": {
                            "name": "Красно-ягодный чизкейк",
                            "description": "Сливочный чизкейк с хрустящей основой, соусом из красных ягод ручной работы и цитрусовыми нотками.",
                            "pairing": "Десертное вино или эспрессо.",
                            "intolerance": "Содержит глютен, молоко и яйца."
                      },
                      "ingredients": {
                            "Сливочный сыр": "Сливочная основа из свежего сыра, сахара и яиц.",
                            "Красные ягоды": "Клубника, ежевика и малина медленно превращаются в интенсивный соус."
                      }
                },
                "drink-citrico-casa": {
                      "text": {
                            "name": "Домашний цитрусовый напиток",
                            "description": "Освежающий напиток с сицилийским лимоном, мятой, газированной водой и сиропом ручной работы.",
                            "pairing": "Сочетается с легкими закусками, блюдами из морепродуктов и цитрусовыми блюдами.",
                            "intolerance": "Без лактозы и глютена. Может содержать сахар."
                      },
                      "ingredients": {
                            "Сицилийский лимон": "Ароматные цитрусовые, придающие элегантную кислотность.",
                            "Мятный": "Свежие травы аккуратно перемешать, чтобы высвободить аромат без горечи."
                      }
                },
                "ostras-limao-caviar": {
                      "text": {
                            "name": "Устрицы с сицилийским лимоном и икрой",
                            "description": "Свежие устрицы подаются со льдом, дополненные сицилийским лимоном, нежным оливковым маслом, свежими травами и нотками икры.",
                            "pairing": "Брют Шампанское, натуральное игристое вино или белое минеральное вино.",
                            "intolerance": "Содержит морепродукты. Без глютена и без лактозы в оригинальной рецептуре."
                      },
                      "ingredients": {
                            "Устрицы": "Свежие устрицы подаются холодными, чтобы сохранить их океанский вкус и нежную текстуру.",
                            "Сицилийский лимон": "Добавляет ароматную кислотность и очищает вкус.",
                            "Икра": "Утонченное, слегка соленое послевкусие, усиливающее вкус моря."
                      }
                },
                "risoto-camarao-limao": {
                      "text": {
                            "name": "Ризотто с креветками и сицилийским лимоном",
                            "description": "Сливочное ризотто с креветками-гриль, дополненное сицилийским лимоном, пармезаном, свежей зеленью и ароматным оливковым маслом.",
                            "pairing": "Полное белое вино, легкое Шардоне или Совиньон Блан.",
                            "intolerance": "Содержит моллюсков, молоко и сыр. Без глютена в оригинальном рецепте."
                      },
                      "ingredients": {
                            "Креветка": "Креветки, быстро приготовленные на гриле, сохраняют твердую текстуру и сладкий вкус.",
                            "Арборио": "Итальянский рис, богатый крахмалом, который придает ризотто кремовую текстуру.",
                            "пармезан": "Выдержанный сыр, придающий глубину, соленость и сливочность."
                      }
                },
                "tiramisu-cafe-cacau": {
                      "text": {
                            "name": "Классический тирамису",
                            "description": "Итальянский десерт с кремом маскарпоне, печеньем, пропитанным эспрессо, и горьковатым послевкусием какао.",
                            "pairing": "Эспрессо, десертное вино или миндальный ликер.",
                            "intolerance": "Содержит глютен, молоко и яйца. Традиционный рецепт может содержать алкоголь."
                      },
                      "ingredients": {
                            "Маскарпоне": "Итальянский сливочный сыр с легкой, бархатистой текстурой.",
                            "Эспрессо": "Насыщенный кофе, который уравновешивает сладость и придает характерный аромат.",
                            "Какао": "Горькое послевкусие, контрастирующее со сладкими сливками."
                      }
                },
                "spritz-maracuja": {
                      "text": {
                            "name": "Брызги маракуйи",
                            "description": "Легкий тропический напиток с нотами маракуйи, игристого вина, газированной воды, мяты и цитрусового послевкусия.",
                            "pairing": "Сочетается с холодными закусками, морепродуктами и легкими десертами.",
                            "intolerance": "Без лактозы и глютена. Может содержать алкоголь и сахар."
                      },
                      "ingredients": {
                            "Маракуйя": "Тропические фрукты с яркой кислинкой, используемые для аромата и свежести.",
                            "Игристое вино": "Легкая игристая основа, придающая напитку элегантность.",
                            "Мятный": "Ароматические травы придают послевкусию свежесть."
                      }
                }
          },
          "nl": {
                "vinagrete-polvo": {
                      "text": {
                            "name": "Octopusvinaigrette",
                            "description": "Malse octopusblokjes gekruid met olijfolie, Siciliaanse citroen, tomaat, rode ui, paprika en verse kruiden.",
                            "pairing": "Brut mousserende wijn, lichte witte wijn of een citruscocktail.",
                            "intolerance": "Bevat zeevruchten. Glutenvrij en lactosevrij volgens het originele recept."
                      },
                      "ingredients": {
                            "Octopus": "Langzaam gekookt tot ze zacht zijn, daarna gekoeld en gekruid zodat het de smaken absorbeert.",
                            "Siciliaanse citroen": "Voegt elegante zuurgraad en frisheid toe.",
                            "Rode ui": "Gebruikt in een kleine hoeveelheid voor knapperigheid en aroma. Het kan worden verwijderd in de bestelnotitie."
                      }
                },
                "wagyu-aligot-shimeji": {
                      "text": {
                            "name": "Zeldzame Wagyu met aligot en shimeji",
                            "description": "Zeldzame gegrilde Wagyu, in filets gesneden, geserveerd met romige aligot en in boter gebakken shimeji.",
                            "pairing": "Volle rode wijn zoals Malbec, Cabernet Sauvignon of Syrah.",
                            "intolerance": "Bevat melk en boter in de aligot. Glutenvrij volgens het originele recept."
                      },
                      "ingredients": {
                            "Wagyu": "Hoogwaardig gemarmerd rundvlees, aangebraden op hoog vuur en zeldzaam geserveerd om de sappigheid te behouden.",
                            "Aligot": "Elastische en romige aardappelpuree gemaakt met kaas en boter.",
                            "Shimeji": "In boter gebakken champignons, afgewerkt met kruiden en een vleugje zout."
                      }
                },
                "cheesecake-frutas-vermelhas": {
                      "text": {
                            "name": "Cheesecake met rode bessen",
                            "description": "Romige cheesecake met een knapperige bodem, handgemaakte rode bessensaus en een citrustoets.",
                            "pairing": "Dessertwijn of espresso.",
                            "intolerance": "Bevat gluten, melk en eieren."
                      },
                      "ingredients": {
                            "Roomkaas": "Romige basis gemaakt met verse kaas, suiker en eieren.",
                            "Rode bessen": "Aardbeien, bramen en frambozen langzaam verdampt tot een intense saus."
                      }
                },
                "drink-citrico-casa": {
                      "text": {
                            "name": "Huiscitrusdrankje",
                            "description": "Verfrissend drankje met Siciliaanse citroen, munt, bruisend water en handgemaakte siroop.",
                            "pairing": "Combineert met lichte voorgerechten, zeevruchten en citrusgerechten.",
                            "intolerance": "Lactosevrij en glutenvrij. Kan suiker bevatten."
                      },
                      "ingredients": {
                            "Siciliaanse citroen": "Aromatische citrusvruchten zorgen voor een elegante zuurgraad.",
                            "Munt": "Vers kruid zachtjes gemengd om het aroma zonder bitterheid vrij te geven."
                      }
                },
                "ostras-limao-caviar": {
                      "text": {
                            "name": "Oesters met Siciliaanse citroen en kaviaar",
                            "description": "Verse oesters geserveerd op ijs, afgewerkt met Siciliaanse citroen, delicate olijfolie, verse kruiden en een vleugje kaviaar.",
                            "pairing": "Brut Champagne, natuurmousserende wijn of minerale witte wijn.",
                            "intolerance": "Bevat zeevruchten. Glutenvrij en lactosevrij volgens het originele recept."
                      },
                      "ingredients": {
                            "Oesters": "Verse oesters werden koud geserveerd om hun oceaansmaak en delicate textuur te behouden.",
                            "Siciliaanse citroen": "Voegt geurige zuurgraad toe en reinigt het gehemelte.",
                            "Kaviaar": "Een verfijnde, licht zilte afdronk die de smaak van de zee intensiveert."
                      }
                },
                "risoto-camarao-limao": {
                      "text": {
                            "name": "Garnalenrisotto met Siciliaanse citroen",
                            "description": "Romige risotto met gegrilde garnalen, afgewerkt met Siciliaanse citroen, Parmezaanse kaas, verse kruiden en aromatische olijfolie.",
                            "pairing": "Vollere witte wijn, lichte Chardonnay of Sauvignon Blanc.",
                            "intolerance": "Bevat schaaldieren, melk en kaas. Glutenvrij volgens het originele recept."
                      },
                      "ingredients": {
                            "Garnaal": "Snel gegrilde garnalen om een ​​stevige textuur en zoete smaak te behouden.",
                            "Arborio": "Italiaanse rijst rijk aan zetmeel, verantwoordelijk voor de romigheid van de risotto.",
                            "Parmezaanse kaas": "Gerijpte kaas die diepte, zoutgehalte en romigheid toevoegt."
                      }
                },
                "tiramisu-cafe-cacau": {
                      "text": {
                            "name": "Klassieke tiramisu",
                            "description": "Italiaans dessert met mascarponecrème, koekjes gedrenkt in espresso en een bittere cacao-afdronk.",
                            "pairing": "Espresso, dessertwijn of amandellikeur.",
                            "intolerance": "Bevat gluten, melk en eieren. Het traditionele recept kan alcohol bevatten."
                      },
                      "ingredients": {
                            "Mascarpone": "Italiaanse romige kaas die een lichte, fluweelzachte textuur geeft.",
                            "Espresso": "Intense koffie die de zoetheid in evenwicht brengt en een onderscheidend aroma afgeeft.",
                            "Cacao": "Bittere afdronk die contrasteert met de zoete room."
                      }
                },
                "spritz-maracuja": {
                      "text": {
                            "name": "Passievrucht spritz",
                            "description": "Licht tropisch drankje met passievrucht, mousserende wijn, bruisend water, munt en een citrusafdronk.",
                            "pairing": "Combineert met koude voorgerechten, zeevruchten en lichte desserts.",
                            "intolerance": "Lactosevrij en glutenvrij. Kan alcohol en suiker bevatten."
                      },
                      "ingredients": {
                            "Passievrucht": "Tropisch fruit met een heldere zuurgraad, gebruikt voor aroma en frisheid.",
                            "Mousserende wijn": "Lichte bubbelbasis die de drank elegant maakt.",
                            "Munt": "Aromatisch kruid dat zorgt voor frisheid in de afdronk."
                      }
                }
          },
          "zh": {
                "vinagrete-polvo": {
                      "text": {
                            "name": "章鱼醋汁",
                            "description": "嫩章鱼丁，用橄榄油、西西里柠檬、番茄、红洋葱、辣椒和新鲜香草调味。",
                            "pairing": "干型起泡酒、清淡白葡萄酒或柑橘鸡尾酒。",
                            "intolerance": "含有海鲜。原配方中不含麸质和乳糖。"
                      },
                      "ingredients": {
                            "章鱼": "慢煮直至变软，然后冷却并调味，以吸收味道。",
                            "西西里柠檬": "增添优雅的酸度和新鲜度。",
                            "红洋葱": "少量用于松脆和香气。可以在订单备注中删除。"
                      }
                },
                "wagyu-aligot-shimeji": {
                      "text": {
                            "name": "稀有和牛配 Aligot 和 Shimeji",
                            "description": "罕见的烤和牛，切成鱼片，配以奶油阿里戈特和黄油炒的芝士。",
                            "pairing": "酒体浓郁的红葡萄酒，如马尔贝克、赤霞珠或西拉。",
                            "intolerance": "等份中含有牛奶和黄油。原配方中不含麸质。"
                      },
                      "ingredients": {
                            "和牛": "优质的高度大理石花纹的牛肉，经过高温烤制，并生熟以保持多汁。",
                            "阿利戈特": "用奶酪和黄油制成的弹性奶油土豆泥。",
                            "志地": "用黄油炒蘑菇，最后加入香草和少许盐。"
                      }
                },
                "cheesecake-frutas-vermelhas": {
                      "text": {
                            "name": "红浆果芝士蛋糕",
                            "description": "奶油芝士蛋糕，底脆，手工制作的红浆果酱和柑橘味。",
                            "pairing": "甜酒或浓缩咖啡。",
                            "intolerance": "含有麸质、牛奶和鸡蛋。"
                      },
                      "ingredients": {
                            "奶油奶酪": "奶油底料由新鲜奶酪、糖和鸡蛋制成。",
                            "红色浆果": "草莓、黑莓和覆盆子慢慢地变成浓郁的酱汁。"
                      }
                },
                "drink-citrico-casa": {
                      "text": {
                            "name": "自制柑橘饮料",
                            "description": "清爽饮料，含有西西里柠檬、薄荷、苏打水和手工糖浆。",
                            "pairing": "适合搭配清淡的开胃菜、海鲜和柑橘类菜肴。",
                            "intolerance": "不含乳糖和麸质。可能含有糖。"
                      },
                      "ingredients": {
                            "西西里柠檬": "芳香的柑橘类水果用来带来优雅的酸度。",
                            "薄荷": "新鲜药草轻轻搅拌，释放香气，无苦味。"
                      }
                },
                "ostras-limao-caviar": {
                      "text": {
                            "name": "牡蛎配西西里柠檬和鱼子酱",
                            "description": "新鲜牡蛎加冰，最后加入西西里柠檬、精致的橄榄油、新鲜香草和少许鱼子酱。",
                            "pairing": "干型香槟、天然起泡酒或矿物白葡萄酒。",
                            "intolerance": "含有海鲜。原配方中不含麸质和乳糖。"
                      },
                      "ingredients": {
                            "牡蛎": "新鲜牡蛎冷食，以保留其海洋风味和细腻的质地。",
                            "西西里柠檬": "添加芬芳的酸度并净化口感。",
                            "鱼子酱": "精致的微咸余味增强了海洋的味道。"
                      }
                },
                "risoto-camarao-limao": {
                      "text": {
                            "name": "西西里柠檬虾烩饭",
                            "description": "奶油烩饭配烤虾，最后加入西西里柠檬、帕尔马干酪、新鲜香草和芳香橄榄油。",
                            "pairing": "富勒白葡萄酒、清淡霞多丽或长相思。",
                            "intolerance": "含有贝类、牛奶和奶酪。原配方中不含麸质。"
                      },
                      "ingredients": {
                            "虾": "快速烤虾，保持紧实的口感和鲜甜的味道。",
                            "阿博里奥": "意大利大米富含淀粉，是意大利调味饭的奶油味的来源。",
                            "帕尔马干酪": "陈年奶酪可增加深度、盐度和奶油味。"
                      }
                },
                "tiramisu-cafe-cacau": {
                      "text": {
                            "name": "经典提拉米苏",
                            "description": "意大利甜点，配以马斯卡彭奶油、浸泡在浓缩咖啡中的饼干和苦可可的余味。",
                            "pairing": "浓缩咖啡、甜酒或杏仁利口酒。",
                            "intolerance": "含有麸质、牛奶和鸡蛋。传统食谱可能含有酒精。"
                      },
                      "ingredients": {
                            "马斯卡彭": "意大利奶油奶酪，质地轻盈、柔软。",
                            "浓缩咖啡": "浓郁的咖啡平衡了甜味并带来独特的香气。",
                            "可可": "苦涩的余味与甜奶油形成鲜明对比。"
                      }
                },
                "spritz-maracuja": {
                      "text": {
                            "name": "百香果雪碧",
                            "description": "清淡的热带饮料，带有百香果、起泡酒、起泡水、薄荷和柑橘的余味。",
                            "pairing": "适合搭配冷盘、海鲜和清淡甜点。",
                            "intolerance": "不含乳糖和麸质。可能含有酒精和糖。"
                      },
                      "ingredients": {
                            "百香果": "热带水果，酸度明亮，用于香气和新鲜度。",
                            "起泡酒": "淡淡的气泡底使饮料变得优雅。",
                            "薄荷": "芳香草本植物用来给余味带来清新感。"
                      }
                }
          },
          "ja": {
                "vinagrete-polvo": {
                      "text": {
                            "name": "タコのビネグレットソース",
                            "description": "角切りにした柔らかいタコをオリーブオイル、シチリア産レモン、トマト、赤玉ねぎ、ピーマン、フレッシュハーブで味付けしました。",
                            "pairing": "ブリュット スパークリング ワイン、軽い白ワイン、または柑橘類のカクテル。",
                            "intolerance": "魚介類が含まれています。オリジナルレシピでグルテンフリー、乳糖フリー。"
                      },
                      "ingredients": {
                            "タコ": "柔らかくなるまでゆっくりと調理し、冷やして味を染み込ませます。",
                            "シチリア産レモン": "上品な酸味と爽やかさをプラス。",
                            "赤玉ねぎ": "歯ごたえと香りを出すために少量使用されます。注文メモにて削除可能です。"
                      }
                },
                "wagyu-aligot-shimeji": {
                      "text": {
                            "name": "希少和牛のアリゴとシメジ添え",
                            "description": "希少な和牛のグリルをフィレにスライスし、クリーミーなアリゴとバターソテーしたしめじを添えて。",
                            "pairing": "マルベック、カベルネ・ソーヴィニヨン、シラーなどのフルボディの赤ワイン。",
                            "intolerance": "アリゴにミルクとバターが入っています。オリジナルレシピでグルテンフリー。"
                      },
                      "ingredients": {
                            "和牛": "霜降りの高級牛肉を強火で焼き、ジューシーさを保つレアな味わいに仕上げました。",
                            "アリゴット": "チーズとバターを使用した、弾力のあるクリーミーなポテトピューレ。",
                            "しめじ": "キノコをバターでソテーし、ハーブと塩少々で仕上げました。"
                      }
                },
                "cheesecake-frutas-vermelhas": {
                      "text": {
                            "name": "レッドベリーのチーズケーキ",
                            "description": "サクサクしたベース、手作りのレッドベリーソース、柑橘系の香りが特徴のクリーミーなチーズケーキ。",
                            "pairing": "デザートワインまたはエスプレッソ。",
                            "intolerance": "グルテン、牛乳、卵が含まれています。"
                      },
                      "ingredients": {
                            "クリームチーズ": "フレッシュチーズ、砂糖、卵で作ったクリーミーなベース。",
                            "赤い実": "イチゴ、ブラックベリー、ラズベリーがゆっくりと濃厚なソースに変化します。"
                      }
                },
                "drink-citrico-casa": {
                      "text": {
                            "name": "ハウスシトラスドリンク",
                            "description": "シチリア産レモン、ミント、炭酸水、手作りシロップを加えた爽やかなドリンク。",
                            "pairing": "軽い前菜、シーフード、柑橘系の料理と合わせてください。",
                            "intolerance": "乳糖フリー、グルテンフリー。砂糖が含まれる場合があります。"
                      },
                      "ingredients": {
                            "シチリア産レモン": "香り豊かな柑橘類を使用し、エレガントな酸味をもたらします。",
                            "ミント": "フレッシュハーブを優しく混ぜて、苦みのない香りを放ちます。"
                      }
                },
                "ostras-limao-caviar": {
                      "text": {
                            "name": "牡蠣のシチリア産レモンとキャビア添え",
                            "description": "新鮮な牡蠣を氷の上で提供し、シチリア産レモン、繊細なオリーブオイル、フレッシュハーブ、そしてほんのりキャビアで仕上げました。",
                            "pairing": "ブリュット シャンパーニュ、ナチュラル スパークリング ワイン、またはミネラル感のある白ワイン。",
                            "intolerance": "魚介類が含まれています。オリジナルレシピでグルテンフリー、乳糖フリー。"
                      },
                      "ingredients": {
                            "牡蠣": "新鮮な牡蠣は、海の風味と繊細な食感を保つために冷たくしてお召し上がりいただけます。",
                            "シチリア産レモン": "香り豊かな酸味が加わり、口の中がすっきりします。",
                            "キャビア": "海の味を引き締める、上品なほんのり塩味に仕上げました。"
                      }
                },
                "risoto-camarao-limao": {
                      "text": {
                            "name": "海老のリゾット シチリア産レモン添え",
                            "description": "グリルしたエビを添えたクリーミーなリゾットを、シチリア産レモン、パルメザンチーズ、フレッシュハーブ、香り豊かなオリーブオイルで仕上げました。",
                            "pairing": "ふくよかな白ワイン、軽いシャルドネまたはソーヴィニヨン・ブラン。",
                            "intolerance": "貝類、牛乳、チーズが含まれています。オリジナルレシピでグルテンフリー。"
                      },
                      "ingredients": {
                            "エビ": "エビをさっと焼き上げ、しっかりとした食感と甘みを残しました。",
                            "アルボリオ": "でんぷんが豊富なイタリア米で、リゾットのクリーミーさの原因になります。",
                            "パルメザンチーズ": "深み、塩気、クリーミーさを加えた熟成チーズ。"
                      }
                },
                "tiramisu-cafe-cacau": {
                      "text": {
                            "name": "クラシックティラミス",
                            "description": "マスカルポーネクリーム、エスプレッソに浸したビスケット、ほろ苦いココア仕上げのイタリアのデザート。",
                            "pairing": "エスプレッソ、デザートワイン、アーモンドリキュール。",
                            "intolerance": "グルテン、牛乳、卵が含まれています。伝統的なレシピにはアルコールが含まれる場合があります。"
                      },
                      "ingredients": {
                            "マスカルポーネ": "軽くてビロードのような質感を与えるイタリアのクリーミーチーズ。",
                            "エスプレッソ": "甘みのバランスが取れ、独特の香りをもたらす濃厚なコーヒー。",
                            "ココア": "クリームの甘さとは対照的なビターな仕上がり。"
                      }
                },
                "spritz-maracuja": {
                      "text": {
                            "name": "パッションフルーツスプリッツ",
                            "description": "パッション フルーツ、スパークリング ワイン、スパークリング ウォーター、ミント、柑橘系の余韻を加えた軽いトロピカル ドリンクです。",
                            "pairing": "冷たい前菜、シーフード、軽いデザートと合わせてください。",
                            "intolerance": "乳糖フリー、グルテンフリー。アルコールと砂糖が含まれる場合があります。"
                      },
                      "ingredients": {
                            "パッションフルーツ": "鮮やかな酸味を持つトロピカルフルーツ。香りと爽やかさのために使用されます。",
                            "スパークリングワイン": "軽い泡立ちのベースがドリンクをエレガントにします。",
                            "ミント": "香り豊かなハーブを使用し、フィニッシュに爽やかさをもたらします。"
                      }
                }
          },
          "ko": {
                "vinagrete-polvo": {
                      "text": {
                            "name": "문어 비네그레트",
                            "description": "올리브 오일, 시칠리아 레몬, 토마토, 적양파, 고추, 신선한 허브로 양념한 부드러운 문어 요리입니다.",
                            "pairing": "단맛이 나는 스파클링 와인, 라이트 화이트 와인 또는 시트러스 칵테일.",
                            "intolerance": "해산물이 들어있습니다. 원래 레시피대로 글루텐과 유당이 없습니다."
                      },
                      "ingredients": {
                            "문어": "부드러워질 때까지 천천히 조리한 후 식혀 양념을 하여 맛을 흡수합니다.",
                            "시칠리아 레몬": "우아한 산미와 신선함을 더해줍니다.",
                            "적양파": "크런치와 향을 위해 소량으로 사용됩니다. 주문서에서 삭제 가능합니다."
                      }
                },
                "wagyu-aligot-shimeji": {
                      "text": {
                            "name": "알리곳과 시메지를 곁들인 희귀 와규",
                            "description": "등심으로 얇게 썬 희귀한 구운 와규와 크림 같은 알리고트, 버터로 볶은 시메지 요리가 함께 제공됩니다.",
                            "pairing": "말벡, 카베르네 소비뇽, 시라 등 풀 바디 레드 와인.",
                            "intolerance": "알리곳에는 우유와 버터가 들어있습니다. 원래 레시피에는 글루텐이 없습니다."
                      },
                      "ingredients": {
                            "와규": "마블링이 뛰어난 프리미엄 쇠고기를 높은 불에 구워 육즙을 보존하기 위해 레어로 제공합니다.",
                            "알리고": "치즈와 버터로 만든 탄력 있고 크림 같은 감자 퓨레입니다.",
                            "시메지": "버섯을 버터에 볶은 후 허브와 약간의 소금으로 마무리합니다."
                      }
                },
                "cheesecake-frutas-vermelhas": {
                      "text": {
                            "name": "레드베리 치즈케이크",
                            "description": "바삭바삭한 베이스와 수제 레드베리 소스, 시트러스 향이 어우러진 크리미한 치즈케이크입니다.",
                            "pairing": "디저트 와인이나 에스프레소.",
                            "intolerance": "글루텐, 우유, 계란이 함유되어 있습니다."
                      },
                      "ingredients": {
                            "크림 치즈": "신선한 치즈, 설탕, 계란을 넣어 만든 크림 베이스입니다.",
                            "붉은 열매": "딸기, 블랙베리, 라즈베리가 서서히 강렬한 소스로 변해갑니다."
                      }
                },
                "drink-citrico-casa": {
                      "text": {
                            "name": "하우스 감귤 음료",
                            "description": "시칠리아 레몬, 민트, 탄산수, 수제 시럽을 곁들인 상쾌한 음료입니다.",
                            "pairing": "가벼운 전채 요리, 해산물 및 감귤류를 사용한 요리와 짝을 이룹니다.",
                            "intolerance": "유당이 없고 글루텐이 없습니다. 설탕이 함유되어 있을 수 있습니다."
                      },
                      "ingredients": {
                            "시칠리아 레몬": "향기로운 감귤류를 사용하여 우아한 산미를 선사합니다.",
                            "박하": "신선한 허브를 부드럽게 머들링하여 쓴맛 없이 아로마를 발산합니다."
                      }
                },
                "ostras-limao-caviar": {
                      "text": {
                            "name": "시칠리아산 레몬과 캐비어를 곁들인 굴",
                            "description": "신선한 굴을 얼음 위에 얹고 시칠리아산 레몬, 섬세한 올리브 오일, 신선한 허브, 약간의 캐비어로 마무리합니다.",
                            "pairing": "브뤼 샴페인, 네이처 스파클링 와인, 미네랄 화이트 와인.",
                            "intolerance": "해산물이 들어있습니다. 원래 레시피대로 글루텐과 유당이 없습니다."
                      },
                      "ingredients": {
                            "굴": "신선한 굴은 바다의 풍미와 섬세한 질감을 보존하기 위해 차갑게 제공됩니다.",
                            "시칠리아 레몬": "향긋한 산미를 더하고 입맛을 맑게 해줍니다.",
                            "캐비아": "바다의 맛을 더욱 돋보이게 하는 세련되고 살짝 짠맛이 나는 마무리입니다."
                      }
                },
                "risoto-camarao-limao": {
                      "text": {
                            "name": "시칠리아 레몬을 곁들인 새우 리조또",
                            "description": "구운 새우를 곁들인 크리미한 리조또에 시칠리아산 레몬, 파마산 치즈, 신선한 허브와 아로마 올리브 오일을 더해 마무리했습니다.",
                            "pairing": "풀러 화이트 와인, 가벼운 샤르도네 또는 소비뇽 블랑.",
                            "intolerance": "조개류, 우유, 치즈가 들어있습니다. 원래 레시피에는 글루텐이 없습니다."
                      },
                      "ingredients": {
                            "새우": "새우를 빠르게 구워서 단단한 식감과 달콤한 맛을 유지합니다.",
                            "아르보리오": "리조또의 크리미함을 담당하는 전분이 풍부한 이탈리아 쌀입니다.",
                            "파르마 치즈": "깊이감과 짠맛, 크리미함을 더해주는 숙성된 치즈입니다."
                      }
                },
                "tiramisu-cafe-cacau": {
                      "text": {
                            "name": "클래식 티라미수",
                            "description": "마스카포네 크림, 에스프레소에 담근 비스킷, 씁쓸한 코코아 마감이 어우러진 이탈리안 디저트입니다.",
                            "pairing": "에스프레소, 디저트 와인 또는 아몬드 리큐어.",
                            "intolerance": "글루텐, 우유, 계란이 함유되어 있습니다. 전통적인 조리법에는 알코올이 포함될 수 있습니다."
                      },
                      "ingredients": {
                            "마스카포네": "가볍고 벨벳 같은 질감을 선사하는 이탈리안 크리미 치즈입니다.",
                            "에스프레소 커피": "단맛의 균형을 이루고 독특한 향을 선사하는 강렬한 커피입니다.",
                            "코코아": "달콤한 크림과 대조되는 씁쓸한 마무리."
                      }
                },
                "spritz-maracuja": {
                      "text": {
                            "name": "패션프루트 스프레이",
                            "description": "패션프루트, 스파클링 와인, 탄산수, 민트, 시트러스 향이 어우러진 가벼운 열대 음료입니다.",
                            "pairing": "콜드 스타터, 해산물, 가벼운 디저트와 잘 어울립니다.",
                            "intolerance": "유당이 없고 글루텐이 없습니다. 알코올과 설탕이 함유되어 있을 수 있습니다."
                      },
                      "ingredients": {
                            "패션프루트": "밝은 산미를 지닌 열대 과일로 향과 신선함을 위해 사용됩니다.",
                            "발포성 포도주": "음료를 우아하게 만들어주는 가벼운 거품 베이스.",
                            "박하": "마무리에 상쾌함을 더해주는 아로마 허브를 사용합니다."
                      }
                }
          },
          "ar": {
                "vinagrete-polvo": {
                      "text": {
                            "name": "صلصة الأخطبوط",
                            "description": "أخطبوط طري مقطع متبل بزيت الزيتون، الليمون الصقلي، الطماطم، البصل الأحمر، الفلفل والأعشاب الطازجة.",
                            "pairing": "النبيذ الفوار، النبيذ الأبيض الخفيف أو كوكتيل الحمضيات.",
                            "intolerance": "يحتوي على المأكولات البحرية. خالية من الغلوتين واللاكتوز في الوصفة الأصلية."
                      },
                      "ingredients": {
                            "الأخطبوط": "يُطهى ببطء حتى يصبح طريًا، ثم يُبرد ويُتبل حتى يمتص النكهات.",
                            "ليمون صقلية": "يضيف حموضة ونضارة أنيقة.",
                            "بصل أحمر": "يستخدم بكمية قليلة للقرمشة والرائحة. يمكن إزالته في مذكرة الطلب."
                      }
                },
                "wagyu-aligot-shimeji": {
                      "text": {
                            "name": "واغيو نادر مع اليجوت والشيميجي",
                            "description": "واغيو مشوي نادر، مقطع إلى شرائح، يقدم مع اليجوت الكريمي والشيميجي المقلي بالزبدة.",
                            "pairing": "النبيذ الأحمر كامل الجسم مثل Malbec أو Cabernet Sauvignon أو Syrah.",
                            "intolerance": "يحتوي على الحليب والزبدة في اليجوت. خالية من الغلوتين في الوصفة الأصلية."
                      },
                      "ingredients": {
                            "واغيو": "لحم بقري فاخر رخامي للغاية، مشوي على نار عالية ويقدم نادرًا للحفاظ على عصارته.",
                            "اليجوت": "هريسة بطاطس مرنة وكريمية مصنوعة من الجبن والزبدة.",
                            "شيميجي": "فطر مقلي بالزبدة، متبل بالأعشاب وقليل من الملح."
                      }
                },
                "cheesecake-frutas-vermelhas": {
                      "text": {
                            "name": "تشيز كيك بالتوت الأحمر",
                            "description": "تشيز كيك كريمي مع قاعدة مقرمشة، صلصة التوت الأحمر المصنوعة يدوياً ولمسة من الحمضيات.",
                            "pairing": "النبيذ الحلوى أو اسبريسو.",
                            "intolerance": "يحتوي على الغلوتين والحليب والبيض."
                      },
                      "ingredients": {
                            "جبنة كريمية": "قاعدة كريمية مصنوعة من الجبن الطازج والسكر والبيض.",
                            "التوت الأحمر": "يتم تقليل الفراولة والتوت الأسود والتوت ببطء إلى صلصة مكثفة."
                      }
                },
                "drink-citrico-casa": {
                      "text": {
                            "name": "مشروب الحمضيات المنزلي",
                            "description": "مشروب منعش مع ليمون صقلية، نعناع، ​​مياه فوارة وشراب مصنوع يدوياً.",
                            "pairing": "أزواج مع المقبلات الخفيفة والمأكولات البحرية وأطباق الحمضيات.",
                            "intolerance": "خالي من اللاكتوز وخالي من الغلوتين. قد تحتوي على السكر."
                      },
                      "ingredients": {
                            "ليمون صقلية": "تستخدم ثمار الحمضيات العطرية لإضفاء حموضة أنيقة.",
                            "نعناع": "عشبة طازجة مشوشة بلطف لإطلاق رائحة دون مرارة."
                      }
                },
                "ostras-limao-caviar": {
                      "text": {
                            "name": "المحار مع الليمون الصقلي والكافيار",
                            "description": "يتم تقديم المحار الطازج فوق الثلج، مع الليمون الصقلي وزيت الزيتون الرقيق والأعشاب الطازجة ولمسة من الكافيار.",
                            "pairing": "بروت الشمبانيا، النبيذ الطبيعي الفوار أو النبيذ الأبيض المعدني.",
                            "intolerance": "يحتوي على المأكولات البحرية. خالية من الغلوتين واللاكتوز في الوصفة الأصلية."
                      },
                      "ingredients": {
                            "المحار": "يتم تقديم المحار الطازج باردًا للحفاظ على نكهة المحيط وملمسه الرقيق.",
                            "ليمون صقلية": "يضفي حموضة عطرية وينظف الحنك.",
                            "كافيار": "لمسة نهائية مصقولة ومالحة قليلاً تعمل على تكثيف مذاق البحر."
                      }
                },
                "risoto-camarao-limao": {
                      "text": {
                            "name": "ريزوتو الروبيان مع الليمون الصقلي",
                            "description": "ريزوتو كريمي مع روبيان مشوي، منتهي بالليمون الصقلي، البارميزان، الأعشاب الطازجة وزيت الزيتون العطري.",
                            "pairing": "النبيذ الأبيض الكامل أو شاردونيه الخفيف أو ساوفيجنون بلانك.",
                            "intolerance": "يحتوي على المحار والحليب والجبن. خالية من الغلوتين في الوصفة الأصلية."
                      },
                      "ingredients": {
                            "جمبري": "جمبري مشوي بسرعة للحفاظ على قوام متماسك ونكهة حلوة.",
                            "أربوريو": "الأرز الإيطالي الغني بالنشا المسؤول عن كريمة الريزوتو.",
                            "البارميزان": "الجبن القديم الذي يضيف العمق والملوحة والدسمة."
                      }
                },
                "tiramisu-cafe-cacau": {
                      "text": {
                            "name": "تيراميسو كلاسيكي",
                            "description": "حلوى إيطالية مع كريمة المسكربون، البسكويت المنقوع في الإسبريسو والكاكاو المر.",
                            "pairing": "إسبرسو أو نبيذ الحلوى أو مشروب اللوز.",
                            "intolerance": "يحتوي على الغلوتين والحليب والبيض. الوصفة التقليدية قد تحتوي على الكحول."
                      },
                      "ingredients": {
                            "ماسكاربوني": "جبنة كريمية إيطالية تعطي ملمسًا خفيفًا ومخمليًا.",
                            "اسبريسو": "قهوة مركزة توازن الحلاوة وتضفي رائحة مميزة.",
                            "الكاكاو": "لمسة نهائية مريرة تتناقض مع الكريمة الحلوة."
                      }
                },
                "spritz-maracuja": {
                      "text": {
                            "name": "رذاذ فاكهة الباشن فروت",
                            "description": "مشروب استوائي خفيف مع باشن فروت، نبيذ فوار، مياه فوارة، نعناع ولمسة نهائية من الحمضيات.",
                            "pairing": "أزواج مع المقبلات الباردة والمأكولات البحرية والحلويات الخفيفة.",
                            "intolerance": "خالي من اللاكتوز وخالي من الغلوتين. قد يحتوي على الكحول والسكر."
                      },
                      "ingredients": {
                            "فاكهة العاطفة": "فاكهة استوائية ذات حموضة مشرقة، تستخدم للرائحة والنضارة.",
                            "النبيذ الفوار": "قاعدة فقاعية خفيفة تجعل المشروب أنيقًا.",
                            "نعناع": "عشب عطري يستخدم لإضفاء النضارة على اللمسة النهائية."
                      }
                }
          },
          "pl": {
                "vinagrete-polvo": {
                      "text": {
                            "name": "Winegret z ośmiornicy",
                            "description": "Delikatna ośmiornica pokrojona w kostkę doprawiona oliwą z oliwek, sycylijską cytryną, pomidorem, czerwoną cebulą, papryką i świeżymi ziołami.",
                            "pairing": "Brutalne wino musujące, lekkie białe wino lub koktajl cytrusowy.",
                            "intolerance": "Zawiera owoce morza. W oryginalnej recepturze bez glutenu i laktozy."
                      },
                      "ingredients": {
                            "Ośmiornica": "Gotowane na wolnym ogniu do miękkości, następnie schłodzone i doprawione, aby wchłonęło smaki.",
                            "Sycylijska cytryna": "Dodaje eleganckiej kwasowości i świeżości.",
                            "Czerwona cebula": "Stosowany w niewielkiej ilości dla uzyskania chrupkości i aromatu. Można go usunąć w nocie zamówienia."
                      }
                },
                "wagyu-aligot-shimeji": {
                      "text": {
                            "name": "Rzadkie wagyu z aligotem i shimeji",
                            "description": "Rzadkie grillowane wagyu, pokrojone w filety, podawane z kremowym aligotem i shimeji smażonym na maśle.",
                            "pairing": "Wino czerwone o pełnym smaku, takie jak Malbec, Cabernet Sauvignon lub Syrah.",
                            "intolerance": "Zawiera mleko i masło w aligocie. Bezglutenowe według oryginalnej receptury."
                      },
                      "ingredients": {
                            "Wagyu": "Wołowina premium o wysokiej marmurkowatości, smażona na dużym ogniu i podawana rzadko, aby zachować soczystość.",
                            "Aligot": "Elastyczne i kremowe puree ziemniaczane na bazie sera i masła.",
                            "Shimeji": "Grzyby smażone na maśle, wykończone ziołami i odrobiną soli."
                      }
                },
                "cheesecake-frutas-vermelhas": {
                      "text": {
                            "name": "Sernik z czerwonymi jagodami",
                            "description": "Kremowy sernik z chrupiącym spodem, ręcznie robionym sosem z czerwonych jagód i nutą cytrusów.",
                            "pairing": "Wino deserowe lub espresso.",
                            "intolerance": "Zawiera gluten, mleko i jaja."
                      },
                      "ingredients": {
                            "Ser topiony": "Kremowa baza na bazie świeżego sera, cukru i jajek.",
                            "Czerwone jagody": "Truskawki, jeżyny i maliny powoli przekształcają się w intensywny sos."
                      }
                },
                "drink-citrico-casa": {
                      "text": {
                            "name": "Domowy napój cytrusowy",
                            "description": "Orzeźwiający napój z sycylijską cytryną, miętą, wodą gazowaną i ręcznie robionym syropem.",
                            "pairing": "Pasuje do lekkich przystawek, owoców morza i dań z nutą cytrusów.",
                            "intolerance": "Bez laktozy i bez glutenu. Może zawierać cukier."
                      },
                      "ingredients": {
                            "Sycylijska cytryna": "Aromatyczne owoce cytrusowe, które wnoszą elegancką kwasowość.",
                            "Mennica": "Świeże zioło delikatnie zmiksowane, aby wydobyć aromat bez goryczy."
                      }
                },
                "ostras-limao-caviar": {
                      "text": {
                            "name": "Ostrygi z sycylijską cytryną i kawiorem",
                            "description": "Świeże ostrygi podawane na lodzie, wykończone sycylijską cytryną, delikatną oliwą z oliwek, świeżymi ziołami i odrobiną kawioru.",
                            "pairing": "Brut Champagne, naturalne wino musujące lub białe wino mineralne.",
                            "intolerance": "Zawiera owoce morza. W oryginalnej recepturze bez glutenu i laktozy."
                      },
                      "ingredients": {
                            "Ostrygi": "Świeże ostrygi podawane na zimno, aby zachować ich oceaniczny smak i delikatną konsystencję.",
                            "Sycylijska cytryna": "Dodaje pachnącej kwasowości i oczyszcza podniebienie.",
                            "Kawior": "Wyrafinowany, lekko słony finisz, który intensyfikuje smak morza."
                      }
                },
                "risoto-camarao-limao": {
                      "text": {
                            "name": "Risotto z krewetkami i sycylijską cytryną",
                            "description": "Kremowe risotto z grillowanymi krewetkami, wykończone sycylijską cytryną, parmezanem, świeżymi ziołami i aromatyczną oliwą z oliwek.",
                            "pairing": "Wino białe pełniejsze, lekkie Chardonnay lub Sauvignon Blanc.",
                            "intolerance": "Zawiera skorupiaki, mleko i ser. Bezglutenowe według oryginalnej receptury."
                      },
                      "ingredients": {
                            "Krewetka": "Szybko grillowane krewetki, aby zachować jędrną konsystencję i słodki smak.",
                            "Arborio": "Włoski ryż bogaty w skrobię, odpowiedzialną za kremowość risotto.",
                            "Parmezan": "Dojrzały ser dodający głębi, zasolenia i kremowości."
                      }
                },
                "tiramisu-cafe-cacau": {
                      "text": {
                            "name": "Klasyczne tiramisu",
                            "description": "Włoski deser z kremem mascarpone, ciasteczkami nasączonymi espresso i finiszem gorzkiego kakao.",
                            "pairing": "Espresso, wino deserowe lub likier migdałowy.",
                            "intolerance": "Zawiera gluten, mleko i jaja. Tradycyjny przepis może zawierać alkohol."
                      },
                      "ingredients": {
                            "Mascarpone": "Włoski ser śmietankowy nadający lekką, aksamitną konsystencję.",
                            "Espresso": "Intensywna kawa, która równoważy słodycz i nadaje charakterystyczny aromat.",
                            "Kakao": "Gorzki finisz kontrastujący ze słodką śmietanką."
                      }
                },
                "spritz-maracuja": {
                      "text": {
                            "name": "Spritz z marakui",
                            "description": "Lekki tropikalny napój z marakują, winem musującym, wodą gazowaną, miętą i cytrusowym finiszem.",
                            "pairing": "Pasuje do zimnych przystawek, owoców morza i lekkich deserów.",
                            "intolerance": "Bez laktozy i bez glutenu. Może zawierać alkohol i cukier."
                      },
                      "ingredients": {
                            "Marakuja": "Owoce tropikalne o jasnej kwasowości, wykorzystywane w celu uzyskania aromatu i świeżości.",
                            "Wino musujące": "Lekka musująca baza, która dodaje napojowi elegancji.",
                            "Mennica": "Aromatyczne zioło stosowane w celu dodania świeżości do finiszu."
                      }
                }
          },
          "sv": {
                "vinagrete-polvo": {
                      "text": {
                            "name": "Bläckfiskvinägrett",
                            "description": "Mör tärnad bläckfisk kryddad med olivolja, siciliansk citron, tomat, rödlök, paprika och färska örter.",
                            "pairing": "Brut mousserande vin, lätt vitt vin eller en citruscocktail.",
                            "intolerance": "Innehåller skaldjur. Glutenfri och laktosfri i originalreceptet."
                      },
                      "ingredients": {
                            "Bläckfisk": "Koka långsamt tills den är mjuk, sedan kyld och kryddad så att den absorberar smakerna.",
                            "siciliansk citron": "Tillför elegant syra och fräschör.",
                            "Rödlök": "Används i en liten mängd för crunch och arom. Det går att ta bort i orderanteckningen."
                      }
                },
                "wagyu-aligot-shimeji": {
                      "text": {
                            "name": "Sällsynt wagyu med aligot och shimeji",
                            "description": "Sällsynt grillad wagyu, skivad i filéer, serverad med krämig aligot och smörstekt shimeji.",
                            "pairing": "Fylligt rött vin som Malbec, Cabernet Sauvignon eller Syrah.",
                            "intolerance": "Innehåller mjölk och smör i aligoten. Glutenfri i originalreceptet."
                      },
                      "ingredients": {
                            "Wagyu": "Premium marmorerat nötkött, stekt vid hög värme och serverat sällsynt för att bevara saftigheten.",
                            "Aligot": "Elastisk och krämig potatispuré gjord på ost och smör.",
                            "Shimeji": "Svamp stekt i smör, avslutat med örter och en touch av salt."
                      }
                },
                "cheesecake-frutas-vermelhas": {
                      "text": {
                            "name": "Cheesecake med röda bär",
                            "description": "Krämig cheesecake med krispig botten, handgjord rödbärssås och citrustouch.",
                            "pairing": "Dessertvin eller espresso.",
                            "intolerance": "Innehåller gluten, mjölk och ägg."
                      },
                      "ingredients": {
                            "Mjukost": "Krämig bas gjord på färskost, socker och ägg.",
                            "Röda bär": "Jordgubbar, björnbär och hallon reduceras långsamt till en intensiv sås."
                      }
                },
                "drink-citrico-casa": {
                      "text": {
                            "name": "Husets citrusdryck",
                            "description": "Uppfriskande drink med siciliansk citron, mynta, kolsyrat vatten och handgjord sirap.",
                            "pairing": "Passar till lätta förrätter, skaldjur och citrusrätter.",
                            "intolerance": "Laktosfri och glutenfri. Kan innehålla socker."
                      },
                      "ingredients": {
                            "siciliansk citron": "Aromatisk citrusfrukt används för att ge elegant syra.",
                            "Mynta": "Färsk ört försiktigt rörd för att frigöra arom utan bitterhet."
                      }
                },
                "ostras-limao-caviar": {
                      "text": {
                            "name": "Ostron med siciliansk citron och kaviar",
                            "description": "Färska ostron serveras över is, avslutade med siciliansk citron, delikat olivolja, färska örter och en touch av kaviar.",
                            "pairing": "Brut Champagne, naturmousserande vin eller mineralvitt vin.",
                            "intolerance": "Innehåller skaldjur. Glutenfri och laktosfri i originalreceptet."
                      },
                      "ingredients": {
                            "Ostron": "Färska ostron serveras kalla för att bevara deras havssmak och delikata konsistens.",
                            "siciliansk citron": "Tillför doftande syra och rengör gommen.",
                            "Kaviar": "En raffinerad, lätt salt finish som intensifierar smaken av havet."
                      }
                },
                "risoto-camarao-limao": {
                      "text": {
                            "name": "Räkrisotto med siciliansk citron",
                            "description": "Krämig risotto med grillade räkor, avslutade med siciliansk citron, parmesan, färska örter och aromatisk olivolja.",
                            "pairing": "Fylligare vitt vin, lätt Chardonnay eller Sauvignon Blanc.",
                            "intolerance": "Innehåller skaldjur, mjölk och ost. Glutenfri i originalreceptet."
                      },
                      "ingredients": {
                            "Räka": "Snabbt grillade räkor för att behålla en fast konsistens och söt smak.",
                            "Arborio": "Italienskt ris rikt på stärkelse, ansvarigt för risottons krämighet.",
                            "Parmesan": "Lagrad ost som tillför djup, salthalt och krämighet."
                      }
                },
                "tiramisu-cafe-cacau": {
                      "text": {
                            "name": "Klassisk tiramisu",
                            "description": "Italiensk dessert med mascarponekräm, kex indränkta i espresso och bitter kakaoavslutning.",
                            "pairing": "Espresso, dessertvin eller mandellikör.",
                            "intolerance": "Innehåller gluten, mjölk och ägg. Det traditionella receptet kan innehålla alkohol."
                      },
                      "ingredients": {
                            "Mascarpone": "Italiensk krämig ost som ger en lätt sammetslen konsistens.",
                            "Espresso": "Intensivt kaffe som balanserar sötma och ger en distinkt arom.",
                            "Kakao": "Bitter finish som står i kontrast till den söta grädden."
                      }
                },
                "spritz-maracuja": {
                      "text": {
                            "name": "Passionsfruktsprits",
                            "description": "Lätt tropisk drink med passionsfrukt, mousserande vin, mousserande vatten, mynta och en citrusfinish.",
                            "pairing": "Passar till kalla förrätter, skaldjur och lättare desserter.",
                            "intolerance": "Laktosfri och glutenfri. Kan innehålla alkohol och socker."
                      },
                      "ingredients": {
                            "Passionsfrukt": "Tropisk frukt med ljus syra, används för arom och friskhet.",
                            "Mousserande vin": "Lätt bubbel bas som gör drinken elegant.",
                            "Mynta": "Aromatisk ört används för att ge fräschör till avslutningen."
                      }
                }
          },
          "tr": {
                "vinagrete-polvo": {
                      "text": {
                            "name": "Ahtapot sosu",
                            "description": "Zeytinyağı, Sicilya limonu, domates, kırmızı soğan, biber ve taze otlarla tatlandırılmış yumuşak doğranmış ahtapot.",
                            "pairing": "Brut köpüklü şarap, hafif beyaz şarap veya narenciye kokteyli.",
                            "intolerance": "Deniz ürünleri içerir. Orijinal tarifte glutensiz ve laktoz içermez."
                      },
                      "ingredients": {
                            "Ahtapot": "Yumuşak oluncaya kadar yavaş pişirilir, daha sonra soğutulur ve baharatlanır, böylece tatlar emilir.",
                            "Sicilya limonu": "Zarif asitlik ve tazelik katar.",
                            "Kırmızı soğan": "Çıtırlık ve aroma için az miktarda kullanılır. Sipariş notunda çıkarılabilir."
                      }
                },
                "wagyu-aligot-shimeji": {
                      "text": {
                            "name": "Aligot ve shimeji ile nadir wagyu",
                            "description": "Fileto halinde dilimlenmiş, kremalı aligot ve tereyağında sotelenmiş shimeji ile servis edilen nadir ızgara wagyu.",
                            "pairing": "Malbec, Cabernet Sauvignon veya Syrah gibi tam gövdeli kırmızı şaraplar.",
                            "intolerance": "Aligotta süt ve tereyağı bulunur. Orijinal tarifte glutensiz."
                      },
                      "ingredients": {
                            "Wagyu": "Yüksek ısıda kızartılmış ve sululuğunu korumak için az pişmiş olarak servis edilen birinci sınıf, yüksek mermerli sığır eti.",
                            "Aligot": "Peynir ve tereyağından yapılan elastik ve kremalı patates püresi.",
                            "Şimeji": "Mantarlar tereyağında sotelenir, otlar ve bir miktar tuzla tamamlanır."
                      }
                },
                "cheesecake-frutas-vermelhas": {
                      "text": {
                            "name": "Kırmızı meyveli cheesecake",
                            "description": "Gevrek tabanlı, el yapımı kırmızı meyve soslu ve narenciye dokunuşlu kremalı cheesecake.",
                            "pairing": "Tatlı şarap veya espresso.",
                            "intolerance": "Gluten, süt ve yumurta içerir."
                      },
                      "ingredients": {
                            "Krem peynir": "Taze peynir, şeker ve yumurtadan yapılan kremalı taban.",
                            "Kırmızı meyveler": "Çilek, böğürtlen ve ahududu yavaş yavaş indirgenerek yoğun bir sos haline getirilir."
                      }
                },
                "drink-citrico-casa": {
                      "text": {
                            "name": "Ev narenciye içeceği",
                            "description": "Sicilya limonu, nane, maden suyu ve el yapımı şurup içeren serinletici içecek.",
                            "pairing": "Hafif başlangıçlar, deniz ürünleri ve narenciye ağırlıklı yemeklerle eşleşir.",
                            "intolerance": "Laktoz içermez ve glutensizdir. Şeker içerebilir."
                      },
                      "ingredients": {
                            "Sicilya limonu": "Aromatik narenciye, zarif bir asitlik sağlamak için kullanılır.",
                            "Nane": "Taze bitki, acılık olmadan aromayı serbest bırakmak için hafifçe karıştırılır."
                      }
                },
                "ostras-limao-caviar": {
                      "text": {
                            "name": "Sicilya limonlu ve havyarlı istiridye",
                            "description": "Buz üzerinde servis edilen taze istiridyeler, Sicilya limonu, narin zeytinyağı, taze otlar ve bir miktar havyar ile tamamlanır.",
                            "pairing": "Brut Şampanyası, doğal köpüklü şarap veya mineral beyaz şarap.",
                            "intolerance": "Deniz ürünleri içerir. Orijinal tarifte glutensiz ve laktoz içermez."
                      },
                      "ingredients": {
                            "İstiridye": "Taze istiridyeler, okyanus lezzetini ve narin dokusunu korumak için soğuk olarak servis edilir.",
                            "Sicilya limonu": "Kokulu asitlik katar ve damağı temizler.",
                            "Havyar": "Denizin tadını yoğunlaştıran rafine, hafif tuzlu bir bitiş."
                      }
                },
                "risoto-camarao-limao": {
                      "text": {
                            "name": "Sicilya limonlu karidesli risotto",
                            "description": "Sicilya limonu, Parmesan, taze otlar ve aromatik zeytinyağı ile tamamlanan ızgara karidesli kremalı risotto.",
                            "pairing": "Daha dolgun beyaz şarap, hafif Chardonnay veya Sauvignon Blanc.",
                            "intolerance": "Kabuklu deniz ürünleri, süt ve peynir içerir. Orijinal tarifte glutensiz."
                      },
                      "ingredients": {
                            "Karides": "Sağlam bir doku ve tatlı tadı korumak için hızla ızgarada kızartılmış karides.",
                            "Arborio": "Risotto'nun kremalı olmasından sorumlu olan, nişasta açısından zengin İtalyan pirinci.",
                            "Parmesan": "Derinlik, tuzluluk ve kremlik katan eski peynir."
                      }
                },
                "tiramisu-cafe-cacau": {
                      "text": {
                            "name": "Klasik tiramisu",
                            "description": "Mascarpone kremalı, espressoya batırılmış bisküvili ve acı kakaolu İtalyan tatlısı.",
                            "pairing": "Espresso, tatlı şarap veya badem likörü.",
                            "intolerance": "Gluten, süt ve yumurta içerir. Geleneksel tarif alkol içerebilir."
                      },
                      "ingredients": {
                            "Mascarpone": "Hafif, kadifemsi bir doku veren kremsi İtalyan peyniridir.",
                            "Espresso": "Tatlılığı dengeleyen ve kendine özgü bir aroma getiren yoğun kahve.",
                            "Kakao": "Tatlı kremayla kontrast oluşturan acı bitiş."
                      }
                },
                "spritz-maracuja": {
                      "text": {
                            "name": "Tutku meyvesi spreyi",
                            "description": "Çarkıfelek meyvesi, köpüklü şarap, maden suyu, nane ve narenciye aromalı hafif tropikal içecek.",
                            "pairing": "Soğuk başlangıçlar, deniz ürünleri ve hafif tatlılarla eşleşir.",
                            "intolerance": "Laktoz içermez ve glutensizdir. Alkol ve şeker içerebilir."
                      },
                      "ingredients": {
                            "Tutku meyvesi": "Aroma ve tazelik için kullanılan, parlak asitli tropik meyve.",
                            "Köpüklü şarap": "İçeceği zarif kılan hafif kabarcıklı taban.",
                            "Nane": "Bitişe tazelik getirmek için kullanılan aromatik bitki."
                      }
                }
          }
    };

export const staticMenuCopies = {
      en: englishMenuCopy,
      fr: frenchMenuCopy,
      it: italianMenuCopy,
      ...generatedMenuCopies
    };

