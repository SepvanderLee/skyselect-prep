// ===== QUIZ DATA =====
const quizData = {
    technisch: {
        title: "Technisch Inzicht",
        timePerQuestion: 45,
        questions: [
            {
                text: "Twee tandwielen grijpen in elkaar. Tandwiel A draait met de klok mee. In welke richting draait tandwiel B?",
                visual: "gears",
                answers: ["Met de klok mee", "Tegen de klok in", "Tandwiel B staat stil", "Hangt af van de grootte"],
                correct: 1,
                explanation: "Wanneer twee tandwielen in elkaar grijpen, draaien ze altijd in tegengestelde richting."
            },
            {
                text: "Een hefboom heeft het draaipunt in het midden. Aan de linkerkant zit een gewicht van 10 kg op 2 meter afstand. Hoeveel kg is nodig aan de rechterkant op 4 meter afstand om in evenwicht te zijn?",
                answers: ["20 kg", "5 kg", "10 kg", "2.5 kg"],
                correct: 1,
                explanation: "Moment links = Moment rechts: 10 × 2 = x × 4, dus x = 5 kg."
            },
            {
                text: "Water stroomt door een buis die smaller wordt. Wat gebeurt er met de stroomsnelheid?",
                answers: ["Neemt af", "Blijft gelijk", "Neemt toe", "Het water stopt"],
                correct: 2,
                explanation: "Continuïteitsvergelijking (A₁v₁ = A₂v₂): kleinere doorsnede → hogere snelheid."
            },
            {
                text: "Een enkele katrol verandert de richting van de kracht. Hoeveel kracht bespaar je ermee?",
                answers: ["50%", "Geen besparing", "25%", "75%"],
                correct: 1,
                explanation: "Een enkele katrol verandert alleen de richting, niet de grootte. Meerdere katrollen (takel) besparen kracht."
            },
            {
                text: "Een vliegtuig vliegt horizontaal met constante snelheid. Welke uitspraak klopt?",
                answers: ["Stuwkracht > luchtweerstand", "Liftkracht > zwaartekracht", "Nettokracht is nul", "Liftkracht is nul"],
                correct: 2,
                explanation: "Constante snelheid en hoogte → alle krachten in evenwicht → nettokracht = 0."
            },
            {
                text: "Drie tandwielen op een rij: A→B→C. A draait met de klok mee. Hoe draait C?",
                answers: ["Tegen de klok in", "Met de klok mee", "C staat stil", "Hangt af van B's grootte"],
                correct: 1,
                explanation: "A met klok mee → B tegen klok in → C weer met de klok mee."
            },
            {
                text: "Hydraulisch systeem: kleine zuiger 1 cm², grote zuiger 10 cm². Je duwt 5 N op de kleine. Hoeveel kracht levert de grote?",
                answers: ["5 N", "50 N", "0.5 N", "500 N"],
                correct: 1,
                explanation: "Wet van Pascal: F₂ = (F₁/A₁) × A₂ = (5/1) × 10 = 50 N."
            },
            {
                text: "Wat doet een langere hefboomarm bij het losdraaien van een bout?",
                answers: ["Meer kracht nodig", "Minder kracht nodig", "Geen verschil", "Bout draait sneller"],
                correct: 1,
                explanation: "Moment = Kracht × Arm. Langere arm → minder kracht nodig."
            },
            {
                text: "Een bal op het hoogste punt na een worp omhoog: snelheid = 0. Wat is de versnelling?",
                answers: ["0 m/s²", "9.81 m/s² omlaag", "9.81 m/s² omhoog", "Hangt af van werpsnelheid"],
                correct: 1,
                explanation: "Zwaartekrachtversnelling werkt altijd naar beneden (9.81 m/s²), ongeacht snelheid."
            },
            {
                text: "Een schip van 1000 ton drijft op water. Hoeveel water verplaatst het?",
                answers: ["500 ton", "1000 ton", "2000 ton", "Hangt af van de vorm"],
                correct: 1,
                explanation: "Wet van Archimedes: een drijvend voorwerp verplaatst precies zijn eigen gewicht aan water."
            },
            {
                text: "Een elektrisch circuit heeft twee weerstanden van 6 Ω parallel geschakeld. Wat is de totale weerstand?",
                answers: ["12 Ω", "6 Ω", "3 Ω", "1 Ω"],
                correct: 2,
                explanation: "Parallel: 1/Rt = 1/6 + 1/6 = 2/6, dus Rt = 3 Ω."
            },
            {
                text: "Een ventilator blaast lucht over een gebogen vlak. Aan welke kant ontstaat lagere druk?",
                answers: ["De platte kant", "De bolle kant", "Druk is overal gelijk", "Hangt af van windsnelheid"],
                correct: 1,
                explanation: "Bernoulli: snellere luchtstroom over de bolle kant → lagere druk (basis van liftkracht)."
            },
            {
                text: "Je gooit twee ballen tegelijk: één horizontaal en één laat je vallen. Welke raakt eerst de grond?",
                answers: ["De horizontaal gegooide", "De vallende", "Tegelijkertijd", "Hangt af van de massa"],
                correct: 2,
                explanation: "Zwaartekracht werkt verticaal op beide even hard. De horizontale snelheid verandert de valtijd niet."
            },
            {
                text: "Een container wordt met een kraan opgetild. Het touw kan maximaal 5000 N houden. Wat is het maximale gewicht?",
                answers: ["~250 kg", "~500 kg", "~750 kg", "~1000 kg"],
                correct: 1,
                explanation: "F = m × g → m = F/g = 5000/9.81 ≈ 510 kg, dus ~500 kg."
            },
            {
                text: "Een fietsband knapt eerder op een warme dag. Waarom?",
                answers: ["Rubber wordt zwakker", "Luchtdruk in de band stijgt", "Zwaartekracht verandert", "De velg zet uit"],
                correct: 1,
                explanation: "Wet van Gay-Lussac: bij hogere temperatuur stijgt de druk in een gesloten volume."
            },
            {
                text: "Twee blokken hangen aan een katrol. Blok A = 5 kg, blok B = 3 kg. Welke kant gaat omlaag?",
                answers: ["Blok A", "Blok B", "Beide blijven hangen", "Ze bewegen niet"],
                correct: 0,
                explanation: "Het zwaardere blok (A) heeft een groter gewicht en trekt zijn kant omlaag."
            },
            {
                text: "Waarom is de binnenkant van een bocht op een racebaan hoger dan de buitenkant?",
                answers: ["Om water af te voeren", "Om centripetale kracht te leveren", "Visueel effect", "Om snelheid te verminderen"],
                correct: 1,
                explanation: "De helling (banking) zorgt voor een component van de normaalkracht die als centripetale kracht werkt."
            },
            {
                text: "Een duiker op 10 meter diepte ervaart hoeveel druk (relatief)?",
                answers: ["1 atm", "2 atm", "3 atm", "10 atm"],
                correct: 1,
                explanation: "Elke 10 meter water ≈ 1 atm extra. Op 10 m: 1 atm (lucht) + 1 atm (water) = 2 atm."
            },
            {
                text: "Wat is het voordeel van een wigvorm bij een bijl?",
                answers: ["Meer massa", "Kracht versterken door oppervlak", "Vermindert wrijving", "Mooier uiterlijk"],
                correct: 1,
                explanation: "Een wig zet een kleine kracht over een groot oppervlak om in een grote kracht over een klein oppervlak."
            },
            {
                text: "Een metalen balk wordt verwarmd. Wat gebeurt er?",
                answers: ["Wordt korter", "Wordt langer", "Blijft exact gelijk", "Wordt eerst korter, dan langer"],
                correct: 1,
                explanation: "Thermische uitzetting: metaal zet uit bij verwarming."
            }
        ]
    },
    wiskunde: {
        title: "Wiskunde & Natuurkunde",
        timePerQuestion: 40,
        questions: [
            {
                text: "Een vliegtuig vliegt 800 km/h. Hoeveel km in 45 minuten?",
                answers: ["500 km", "600 km", "650 km", "700 km"],
                correct: 1,
                explanation: "45 min = 0.75 uur. 800 × 0.75 = 600 km."
            },
            {
                text: "Luchtdruk op zeeniveau: 1013 hPa. Halveert elke ~5500m. Druk op 5500m?",
                answers: ["~750 hPa", "~500 hPa", "~250 hPa", "~1000 hPa"],
                correct: 1,
                explanation: "1013 / 2 ≈ 507 hPa, dus ~500 hPa."
            },
            {
                text: "Hoeveel is 15% van 840?",
                answers: ["112", "126", "130", "118"],
                correct: 1,
                explanation: "0.15 × 840 = 126."
            },
            {
                text: "Brandstofverbruik: 3200 L/uur. Tank: 24.000 L. Vliegtijd?",
                answers: ["6.5 uur", "7 uur", "7.5 uur", "8 uur"],
                correct: 2,
                explanation: "24.000 / 3.200 = 7.5 uur."
            },
            {
                text: "Geluid: 343 m/s. Bliksem → 4 sec later donder. Afstand onweer?",
                answers: ["860 m", "1029 m", "1372 m", "1715 m"],
                correct: 2,
                explanation: "343 × 4 = 1372 meter."
            },
            {
                text: "Wat is 3/8 + 1/4?",
                answers: ["4/12", "5/8", "4/8", "7/8"],
                correct: 1,
                explanation: "1/4 = 2/8. Dus 3/8 + 2/8 = 5/8."
            },
            {
                text: "Auto 120 km/h. Vliegtuig 6× zo snel. Snelheid in m/s?",
                answers: ["200 m/s", "120 m/s", "720 m/s", "100 m/s"],
                correct: 0,
                explanation: "120 × 6 = 720 km/h. 720 / 3.6 = 200 m/s."
            },
            {
                text: "Hoeveel graden is 1 radian?",
                answers: ["45°", "57.3°", "90°", "180°"],
                correct: 1,
                explanation: "1 rad = 180°/π ≈ 57.3°."
            },
            {
                text: "Daling: 10.000 → 3.000 ft in 7 min. Daalsnelheid?",
                answers: ["700 ft/min", "1000 ft/min", "1200 ft/min", "1500 ft/min"],
                correct: 1,
                explanation: "7.000 / 7 = 1.000 ft/min."
            },
            {
                text: "Driehoek: basis 12 cm, hoogte 8 cm. Oppervlakte?",
                answers: ["96 cm²", "48 cm²", "42 cm²", "64 cm²"],
                correct: 1,
                explanation: "½ × 12 × 8 = 48 cm²."
            },
            {
                text: "Een vliegtuig verbruikt 2400 kg brandstof per uur. Dichtheid kerosine ≈ 0.8 kg/L. Hoeveel liter per uur?",
                answers: ["1920 L", "3000 L", "2400 L", "1800 L"],
                correct: 1,
                explanation: "Volume = massa / dichtheid = 2400 / 0.8 = 3000 L."
            },
            {
                text: "Wat is √(144) + √(25)?",
                answers: ["15", "17", "13", "19"],
                correct: 1,
                explanation: "√144 = 12, √25 = 5. 12 + 5 = 17."
            },
            {
                text: "Een cirkel heeft straal 7 cm. Wat is de omtrek? (π ≈ 3.14)",
                answers: ["21.98 cm", "43.96 cm", "153.86 cm", "38.48 cm"],
                correct: 1,
                explanation: "Omtrek = 2πr = 2 × 3.14 × 7 = 43.96 cm."
            },
            {
                text: "Vliegsnelheid 450 knopen. 1 knoop ≈ 1.852 km/h. Snelheid in km/h?",
                answers: ["720 km/h", "833 km/h", "650 km/h", "900 km/h"],
                correct: 1,
                explanation: "450 × 1.852 = 833.4 ≈ 833 km/h."
            },
            {
                text: "Een trein rijdt 3 uur met 80 km/h en dan 2 uur met 120 km/h. Gemiddelde snelheid?",
                answers: ["96 km/h", "100 km/h", "104 km/h", "90 km/h"],
                correct: 0,
                explanation: "Totale afstand = (3×80)+(2×120) = 240+240 = 480 km. Tijd = 5 uur. 480/5 = 96 km/h."
            },
            {
                text: "Hoeveel is 2⁸?",
                answers: ["128", "256", "512", "64"],
                correct: 1,
                explanation: "2⁸ = 256."
            },
            {
                text: "Een tank verliest 5% van zijn inhoud per uur. Start: 1000 L. Na 2 uur?",
                answers: ["900 L", "902.5 L", "950 L", "890 L"],
                correct: 1,
                explanation: "Na 1 uur: 1000 × 0.95 = 950. Na 2 uur: 950 × 0.95 = 902.5 L."
            },
            {
                text: "Cos(60°) = ?",
                answers: ["1", "0.5", "0.866", "0"],
                correct: 1,
                explanation: "Cos(60°) = 0.5 (standaard goniometrische waarde)."
            },
            {
                text: "Een bal valt 3 seconden. Hoe ver valt hij? (g = 10 m/s²)",
                answers: ["30 m", "45 m", "90 m", "15 m"],
                correct: 1,
                explanation: "s = ½gt² = ½ × 10 × 9 = 45 m."
            },
            {
                text: "Wisselkoers: 1 EUR = 1.08 USD. Hoeveel euro is 540 USD?",
                answers: ["583 EUR", "500 EUR", "450 EUR", "520 EUR"],
                correct: 1,
                explanation: "540 / 1.08 = 500 EUR."
            }
        ]
    },
    ruimtelijk: {
        title: "Ruimtelijk Inzicht",
        timePerQuestion: 35,
        questions: [
            {
                text: "Kubus 90° naar rechts kantelen. Voorkant = blauw, bovenkant = rood. Wat is nu boven?",
                answers: ["Blauw", "Rood", "Oorspronkelijk rechts", "Oorspronkelijk links"],
                correct: 0,
                explanation: "Bij 90° kantelen naar rechts schuift het voorvlak (blauw) naar boven."
            },
            {
                text: "Je kijkt naar het noorden. Draai 90° rechts, dan 180°, dan 45° links. Richting?",
                answers: ["Noordwest", "West", "Zuidwest", "Zuid"],
                correct: 2,
                explanation: "Noord → +90° = Oost → +180° = West → -45° = Zuidwest."
            },
            {
                text: "Welke uitvouwing past NIET bij een kubus?",
                answers: ["Kruisvorm", "T-vorm", "Alle 6 vlakken op een rij", "L-vorm met uitsteeksel"],
                correct: 2,
                explanation: "6 vlakken op een rechte rij → de uiteinden overlappen bij het vouwen."
            },
            {
                text: "Je vliegt naar het noorden, maakt een bocht van 270° naar links. Richting?",
                answers: ["Oost", "West", "Zuid", "Noord"],
                correct: 0,
                explanation: "270° links = 90° rechts. Noord + 90° rechts = Oost."
            },
            {
                text: "Piramide met vierkante basis: hoeveel vlakken?",
                answers: ["4", "5", "6", "8"],
                correct: 1,
                explanation: "1 vierkant basisvlak + 4 driehoekige zijvlakken = 5."
            },
            {
                text: "Je steekt je rechterhand op voor een spiegel. Welke hand zie je?",
                answers: ["Rechterhand", "Linkerhand", "Beide", "Geen"],
                correct: 1,
                explanation: "Spiegel keert links-rechts om → rechterhand lijkt linkerhand."
            },
            {
                text: "Pijl wijst naar oost op kaart. Kaart 90° met klok mee gedraaid. Werkelijke richting pijl?",
                answers: ["Nog steeds oost", "Zuid", "Noord", "West"],
                correct: 0,
                explanation: "De pijl wijst nog steeds naar het werkelijke oosten — de kaart draaien verandert dat niet."
            },
            {
                text: "Hoeveel ribben heeft een kubus?",
                answers: ["8", "10", "12", "6"],
                correct: 2,
                explanation: "4 boven + 4 onder + 4 verticaal = 12 ribben."
            },
            {
                text: "Papier dubbelvouwen, driehoek uit vouwrand knippen, openvouwen. Wat zie je?",
                answers: ["1 driehoek", "1 ruit/diamant", "2 driehoeken", "Hangt af van positie"],
                correct: 1,
                explanation: "De driehoek wordt gespiegeld → ruitvorm."
            },
            {
                text: "Standaard dobbelsteen: 1 boven, 2 naar je toe. Welk getal rechts?",
                answers: ["3", "4", "5", "6"],
                correct: 0,
                explanation: "Bij standaard dobbelsteen met 1 boven en 2 naar je toe: 3 zit rechts."
            },
            {
                text: "Een driehoekig prisma heeft hoeveel hoekpunten?",
                answers: ["4", "5", "6", "8"],
                correct: 2,
                explanation: "Driehoekig prisma: 2 driehoekige vlakken × 3 hoekpunten = 6."
            },
            {
                text: "Je kijkt naar het zuiden. Draai 135° naar links. Welke richting kijk je?",
                answers: ["Noordoost", "Zuidoost", "Oost", "Noordwest"],
                correct: 1,
                explanation: "Zuid + 135° links (met de klok mee vanuit boven) = Zuidoost."
            },
            {
                text: "Een kubus wordt doormidden gesneden langs de diagonaal van een vlak. Welke vorm is het snijvlak?",
                answers: ["Vierkant", "Driehoek", "Rechthoek", "Zeshoek"],
                correct: 2,
                explanation: "Een diagonale snede door twee evenwijdige vlakken geeft een rechthoek."
            },
            {
                text: "Hoeveel symmetrieassen heeft een gelijkzijdige driehoek?",
                answers: ["1", "2", "3", "6"],
                correct: 2,
                explanation: "Een gelijkzijdige driehoek heeft 3 symmetrieassen (door elk hoekpunt naar het midden van de overstaande zijde)."
            },
            {
                text: "Je vouwt een vierkant papier twee keer dubbel en knipt één hoek af. Hoeveel gaten bij openvouwen?",
                answers: ["1", "2", "4", "8"],
                correct: 2,
                explanation: "Twee keer dubbelvouwen = 4 lagen. Eén knip → 4 gaten bij openvouwen."
            },
            {
                text: "Welk 3D-object heeft 5 vlakken, 8 ribben en 5 hoekpunten?",
                answers: ["Kubus", "Vierkante piramide", "Driehoekig prisma", "Cilinder"],
                correct: 1,
                explanation: "Vierkante piramide: 1 basis (vierkant) + 4 driehoeken = 5 vlakken, 8 ribben, 5 hoekpunten."
            },
            {
                text: "Een kaart is 180° gedraaid. Noorden op de kaart wijst nu naar?",
                answers: ["Oost", "West", "Zuid", "Noorden blijft noorden"],
                correct: 2,
                explanation: "180° draaien keert de richting om: noorden op de kaart wijst nu naar het zuiden."
            },
            {
                text: "Je staat in een lift die naar boven gaat en kijkt in een spiegel. Welke kant beweeg je op in de spiegel?",
                answers: ["Omlaag", "Omhoog", "Links", "Helemaal niet"],
                correct: 1,
                explanation: "Een spiegel spiegelt links-rechts, niet boven-onder. Je beweegt nog steeds omhoog in de spiegel."
            },
            {
                text: "Hoeveel vlakken heeft een icosaëder?",
                answers: ["12", "16", "20", "24"],
                correct: 2,
                explanation: "Een icosaëder (regelmatig veelvlak) heeft 20 driehoekige vlakken."
            },
            {
                text: "Een pijl wijst naar het noordwesten. Je draait hem 225° met de klok mee. Waar wijst hij nu?",
                answers: ["Oost", "Zuid", "West", "Zuidwest"],
                correct: 1,
                explanation: "Noordwest = 315°. 315° + 225° = 540° = 180° = Zuid."
            }
        ]
    },
    cijferreeksen: {
        title: "Cijferreeksen",
        timePerQuestion: 30,
        questions: [
            {
                text: "Welk getal volgt? 2, 4, 8, 16, 32, ...",
                answers: ["48", "64", "36", "128"],
                correct: 1,
                explanation: "Elk getal ×2: 32 × 2 = 64."
            },
            {
                text: "Welk getal volgt? 3, 7, 11, 15, 19, ...",
                answers: ["21", "22", "23", "24"],
                correct: 2,
                explanation: "Steeds +4: 19 + 4 = 23."
            },
            {
                text: "Welk getal volgt? 1, 1, 2, 3, 5, 8, ...",
                answers: ["10", "11", "12", "13"],
                correct: 3,
                explanation: "Fibonacci: elk getal is de som van de twee vorige. 5 + 8 = 13."
            },
            {
                text: "Welk getal volgt? 100, 95, 85, 70, 50, ...",
                answers: ["30", "25", "20", "35"],
                correct: 1,
                explanation: "Verschil groeit: -5, -10, -15, -20, -25. Dus 50 - 25 = 25."
            },
            {
                text: "Welk getal volgt? 2, 6, 18, 54, ...",
                answers: ["108", "162", "72", "216"],
                correct: 1,
                explanation: "Steeds ×3: 54 × 3 = 162."
            },
            {
                text: "Welk getal volgt? 1, 4, 9, 16, 25, ...",
                answers: ["30", "36", "49", "32"],
                correct: 1,
                explanation: "Kwadraten: 1², 2², 3², 4², 5², 6² = 36."
            },
            {
                text: "Welk getal volgt? 0, 1, 3, 6, 10, 15, ...",
                answers: ["18", "20", "21", "24"],
                correct: 2,
                explanation: "Driehoeksgetallen: +1, +2, +3, +4, +5, +6. Dus 15 + 6 = 21."
            },
            {
                text: "Welk getal volgt? 5, 10, 9, 18, 17, 34, ...",
                answers: ["33", "68", "35", "32"],
                correct: 0,
                explanation: "Afwisselend ×2 en -1: 34 - 1 = 33."
            },
            {
                text: "Welk getal volgt? 81, 27, 9, 3, ...",
                answers: ["0", "1", "2", "1.5"],
                correct: 1,
                explanation: "Steeds ÷3: 3 / 3 = 1."
            },
            {
                text: "Welk getal volgt? 2, 3, 5, 7, 11, 13, ...",
                answers: ["15", "17", "19", "14"],
                correct: 1,
                explanation: "Priemgetallen: het volgende priemgetal na 13 is 17."
            },
            {
                text: "Welk getal volgt? 1, 2, 6, 24, 120, ...",
                answers: ["240", "480", "600", "720"],
                correct: 3,
                explanation: "Faculteiten: 1!, 2!, 3!, 4!, 5!, 6! = 720."
            },
            {
                text: "Welk getal volgt? 4, 5, 9, 14, 23, 37, ...",
                answers: ["51", "56", "60", "74"],
                correct: 2,
                explanation: "Elk getal is de som van de twee vorige: 23 + 37 = 60."
            },
            {
                text: "Welk getal volgt? 10, 8, 11, 9, 12, 10, ...",
                answers: ["13", "11", "8", "14"],
                correct: 0,
                explanation: "Afwisselend -2 en +3: 10 + 3 = 13."
            },
            {
                text: "Welk getal volgt? 1, 3, 7, 15, 31, ...",
                answers: ["47", "62", "63", "45"],
                correct: 2,
                explanation: "Elk getal = vorige × 2 + 1: 31 × 2 + 1 = 63."
            },
            {
                text: "Welk getal volgt? 2, 5, 11, 23, 47, ...",
                answers: ["71", "94", "95", "93"],
                correct: 2,
                explanation: "Elk getal = vorige × 2 + 1: 47 × 2 + 1 = 95."
            },
            {
                text: "Welk getal volgt? 256, 128, 64, 32, 16, ...",
                answers: ["4", "8", "12", "10"],
                correct: 1,
                explanation: "Steeds ÷2: 16 / 2 = 8."
            },
            {
                text: "Welk getal volgt? 3, 4, 7, 11, 18, 29, ...",
                answers: ["40", "47", "38", "36"],
                correct: 1,
                explanation: "Fibonacci-variant: elk getal is de som van de twee vorige: 18 + 29 = 47."
            },
            {
                text: "Welk getal volgt? 1, 8, 27, 64, 125, ...",
                answers: ["196", "216", "250", "200"],
                correct: 1,
                explanation: "Derdemachten: 1³, 2³, 3³, 4³, 5³, 6³ = 216."
            },
            {
                text: "Welk getal volgt? 2, 6, 12, 20, 30, ...",
                answers: ["40", "42", "44", "36"],
                correct: 1,
                explanation: "Verschil groeit steeds met 2: +4, +6, +8, +10, +12. Dus 30 + 12 = 42."
            },
            {
                text: "Welk getal volgt? 99, 92, 86, 81, 77, ...",
                answers: ["72", "74", "73", "70"],
                correct: 1,
                explanation: "Verschil neemt steeds met 1 af: -7, -6, -5, -4, -3. Dus 77 - 3 = 74."
            }
        ]
    },
    syllogismen: {
        title: "Syllogismen",
        timePerQuestion: 40,
        questions: [
            {
                text: "Alle piloten dragen een uniform.\nJan draagt een uniform.\n\nConclusie: Jan is een piloot.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, als Jan werkt bij een luchtvaartmaatschappij"],
                correct: 2,
                explanation: "Ongeldig. Dat alle piloten een uniform dragen betekent niet dat iedereen met een uniform een piloot is. Ook politieagenten dragen een uniform."
            },
            {
                text: "Alle vliegtuigen hebben vleugels.\nEen Boeing 747 is een vliegtuig.\n\nConclusie: Een Boeing 747 heeft vleugels.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Alleen als het een passagiersvliegtuig is"],
                correct: 0,
                explanation: "Geldig syllogisme. Als alle vliegtuigen vleugels hebben en een 747 een vliegtuig is, dan heeft een 747 vleugels."
            },
            {
                text: "Geen enkel zoogdier kan ademen onder water.\nDolfijnen zijn zoogdieren.\n\nConclusie: Dolfijnen kunnen niet ademen onder water.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, maar alleen volwassen dolfijnen"],
                correct: 0,
                explanation: "Geldig. Als geen enkel zoogdier onder water kan ademen en dolfijnen zoogdieren zijn, dan kunnen dolfijnen niet onder water ademen."
            },
            {
                text: "Sommige artsen zijn vrouwen.\nSommige vrouwen zijn moeders.\n\nConclusie: Sommige artsen zijn moeders.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, in de meeste gevallen"],
                correct: 2,
                explanation: "Niet te bepalen. 'Sommige' maakt geen dwingend verband. De artsen die vrouw zijn hoeven niet dezelfde vrouwen te zijn die moeder zijn."
            },
            {
                text: "Als het regent, is de straat nat.\nDe straat is nat.\n\nConclusie: Het regent.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, tenzij er een andere oorzaak is"],
                correct: 2,
                explanation: "Bevestiging van het consequens is een logische fout. De straat kan ook nat zijn door een sproeier of gemorst water."
            },
            {
                text: "Alle studenten in groep A spreken Engels.\nMaria zit niet in groep A.\n\nConclusie: Maria spreekt geen Engels.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, als ze in groep B zit"],
                correct: 2,
                explanation: "Niet te bepalen. Dat alle studenten in groep A Engels spreken zegt niets over mensen buiten groep A. Maria kan ook elders Engels geleerd hebben."
            },
            {
                text: "Niets dat van goud is gemaakt is goedkoop.\nSommige ringen zijn van goud.\n\nConclusie: Sommige ringen zijn niet goedkoop.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, maar alleen gouden ringen"],
                correct: 0,
                explanation: "Geldig. De gouden ringen (sommige ringen) zijn van goud, en niets van goud is goedkoop, dus die ringen zijn niet goedkoop."
            },
            {
                text: "Alle treinen in dit land zijn stipt.\nDeze bus is niet stipt.\n\nConclusie: Deze bus is geen trein.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, want bussen zijn nooit treinen"],
                correct: 0,
                explanation: "Geldig. Als alle treinen stipt zijn en deze bus niet stipt is, dan kan het geen trein zijn (want dan zou het wel stipt zijn)."
            },
            {
                text: "Als iemand goed studeert, slaagt die voor het examen.\nPiet is gezakt voor het examen.\n\nConclusie: Piet heeft niet goed gestudeerd.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, als het examen eerlijk was"],
                correct: 0,
                explanation: "Geldig (modus tollens). Als goed studeren → slagen, en Piet is niet geslaagd, dan heeft Piet niet goed gestudeerd."
            },
            {
                text: "Sommige sporters zijn vegetariër.\nAlle vegetariërs eten groenten.\n\nConclusie: Sommige sporters eten groenten.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, maar niet alle sporters"],
                correct: 0,
                explanation: "Geldig. De sporters die vegetariër zijn eten groenten (want alle vegetariërs eten groenten), dus sommige sporters eten groenten."
            },
            {
                text: "Alle katten zijn dieren.\nAlle dieren hebben cellen.\n\nConclusie: Alle katten hebben cellen.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, maar alleen huiskatten"],
                correct: 0,
                explanation: "Geldig (kettingsyllogisme). Katten → dieren → hebben cellen."
            },
            {
                text: "Geen enkel metaal is een vloeistof bij kamertemperatuur.\nKwik is een vloeistof bij kamertemperatuur.\n\nConclusie: Kwik is geen metaal.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, want kwik is speciaal"],
                correct: 1,
                explanation: "De premisse is feitelijk onjuist (kwik IS een metaal dat vloeibaar is bij kamertemperatuur). Logisch gezien volgt de conclusie wél uit de premissen, maar de premisse zelf klopt niet."
            },
            {
                text: "Als het vriest, gaat de verwarming aan.\nDe verwarming staat uit.\n\nConclusie: Het vriest niet.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, als de thermostaat werkt"],
                correct: 0,
                explanation: "Geldig (modus tollens). Als vriezing → verwarming aan, en verwarming staat uit → het vriest niet."
            },
            {
                text: "Alle vluchten naar Azië duren langer dan 6 uur.\nVlucht X duurt 4 uur.\n\nConclusie: Vlucht X gaat niet naar Azië.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, tenzij het een tussenstop heeft"],
                correct: 0,
                explanation: "Geldig (modus tollens). Als alle Azië-vluchten > 6 uur en vlucht X slechts 4 uur duurt, kan het geen Azië-vlucht zijn."
            },
            {
                text: "Sommige boeken zijn fictie.\nSommige fictie is spannend.\n\nConclusie: Sommige boeken zijn spannend.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, in de meeste gevallen"],
                correct: 2,
                explanation: "Niet te bepalen. De 'sommige' groepen hoeven niet te overlappen: de fictieve boeken en de spannende fictie kunnen verschillende werken zijn."
            },
            {
                text: "Alle werknemers van bedrijf Z dragen een badge.\nPeter draagt geen badge.\n\nConclusie: Peter werkt niet bij bedrijf Z.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, als Peter geen bezoeker is"],
                correct: 0,
                explanation: "Geldig (modus tollens). Alle werknemers → badge. Peter → geen badge → geen werknemer van bedrijf Z."
            },
            {
                text: "Als een student slaagt, krijgt hij een diploma.\nLisa heeft een diploma.\n\nConclusie: Lisa is geslaagd.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, als het diploma echt is"],
                correct: 2,
                explanation: "Bevestiging van het consequens. Lisa kan het diploma ook op een andere manier hebben verkregen (bijv. eerdiploma, ander programma)."
            },
            {
                text: "Geen enkel reptiel heeft vacht.\nDit dier heeft vacht.\n\nConclusie: Dit dier is geen reptiel.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, het is waarschijnlijk een zoogdier"],
                correct: 0,
                explanation: "Geldig (modus tollens). Reptielen → geen vacht. Dit dier → vacht → geen reptiel."
            },
            {
                text: "Alle auto's in de showroom zijn nieuw.\nAlle nieuwe auto's hebben garantie.\n\nConclusie: Alle auto's in de showroom hebben garantie.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, maar alleen bij de dealer"],
                correct: 0,
                explanation: "Geldig (kettingsyllogisme). Showroom-auto's → nieuw → garantie."
            },
            {
                text: "Sommige muzikanten zijn componisten.\nAlle componisten kunnen noten lezen.\n\nConclusie: Alle muzikanten kunnen noten lezen.",
                answers: ["Waar", "Niet waar", "Niet te bepalen", "Waar, professionele muzikanten"],
                correct: 2,
                explanation: "Niet te bepalen. Alleen de muzikanten die ook componist zijn kunnen noten lezen. Over de overige muzikanten weten we niets."
            }
        ]
    }
};

// ===== PLANNING DATA =====
const planningExercises = [
    {
        title: "Vliegtuigonderhoud plannen",
        description: "Plan de onderhoudstaken in de juiste tijdslots. Let op de volgorde-eisen.",
        rules: [
            "Motorinspectie (2 uur) moet als eerste worden gedaan",
            "Elektronica check (1 uur) kan pas na de motorinspectie",
            "Bandenwisseling (1 uur) kan op elk moment",
            "Cockpit calibratie (1 uur) moet als laatste",
            "Alle taken moeten binnen 5 uur klaar zijn"
        ],
        timeSlots: ["09:00", "10:00", "11:00", "12:00", "13:00"],
        taskLabels: ["Motorinspectie", "Elektronica check", "Bandenwisseling", "Cockpit calibratie"],
        solution: [
            [1, 1, 0, 0, 0],
            [0, 0, 1, 0, 0],
            [0, 0, 0, 1, 0],
            [0, 0, 0, 0, 1]
        ],
        solutionDescription: "Motor (09-11) → Elektronica (11:00) → Banden (12:00) → Cockpit (13:00)"
    },
    {
        title: "Crew scheduling",
        description: "Plan de bemanning voor een vlucht volgens de beschikbaarheidsbeperkingen.",
        rules: [
            "Kapitein Anna is beschikbaar van 08:00-12:00",
            "Co-piloot Bas is beschikbaar van 09:00-13:00",
            "Er moet overlap zijn van minstens 2 uur",
            "De vlucht duurt 3 uur",
            "De vlucht moet starten tussen 09:00 en 11:00"
        ],
        timeSlots: ["08:00", "09:00", "10:00", "11:00", "12:00"],
        taskLabels: ["Kapitein Anna", "Co-piloot Bas", "Vlucht"],
        solution: [
            [1, 1, 1, 1, 0],
            [0, 1, 1, 1, 1],
            [0, 1, 1, 1, 0]
        ],
        solutionDescription: "Vlucht 09:00-12:00: Anna (08-12) en Bas (09-13) hebben 3 uur overlap."
    },
    {
        title: "Gate-toewijzing",
        description: "Wijs drie vluchten toe aan de juiste gates en tijdslots. Gates moeten vrij zijn.",
        rules: [
            "Vlucht AB10 (2 uur) moet op Gate A",
            "Vlucht CD20 (1 uur) mag niet tegelijk met AB10",
            "Vlucht EF30 (2 uur) moet beginnen na 10:00",
            "Gate A en Gate B zijn beschikbaar",
            "Vlucht CD20 moet op Gate B"
        ],
        timeSlots: ["09:00", "10:00", "11:00", "12:00", "13:00"],
        taskLabels: ["AB10 (Gate A)", "CD20 (Gate B)", "EF30 (Gate B)"],
        solution: [
            [1, 1, 0, 0, 0],
            [0, 0, 1, 0, 0],
            [0, 0, 0, 1, 1]
        ],
        solutionDescription: "AB10 Gate A (09-11), CD20 Gate B (11:00), EF30 Gate B (12-14)"
    }
];

// ===== STATE =====
let currentTest = 'technisch';
let currentQuestion = 0;
let score = 0;
let answered = false;
let timerInterval = null;
let timeLeft = 0;

let currentPlanningExercise = 0;
let planningSelections = {};

let msState = 'idle';
let msRound = 0;
let msTotal = 15;
let msResults = [];
let msTimeout = null;
let msStartTime = 0;
let msCurrentStimulus = null;
let msKeyHandler = null;

// ===== DOM REFS =====
const testTitle = document.getElementById('testTitle');
const testProgress = document.getElementById('testProgress');
const testScore = document.getElementById('testScore');
const questionText = document.getElementById('questionText');
const questionVisual = document.getElementById('questionVisual');
const answersEl = document.getElementById('answers');
const feedbackContainer = document.getElementById('feedbackContainer');
const feedbackEl = document.getElementById('feedback');
const nextQuestionBtn = document.getElementById('nextQuestion');
const resetTestBtn = document.getElementById('resetTest');
const testBody = document.getElementById('testBody');
const multistimuliTestEl = document.getElementById('multistimuliTest');
const planningTestEl = document.getElementById('planningTest');
const questionContainer = document.getElementById('questionContainer');
const testComplete = document.getElementById('testComplete');
const finalScore = document.getElementById('finalScore');
const timerText = document.getElementById('timerText');
const timerPath = document.getElementById('timerPath');
const progressBar = document.getElementById('progressBar');
const timerDisplay = document.getElementById('timerDisplay');

// ===== DISCLAIMER =====
const disclaimerBanner = document.getElementById('disclaimerBanner');
const disclaimerClose = document.getElementById('disclaimerClose');

disclaimerClose.addEventListener('click', () => {
    disclaimerBanner.classList.add('dismissed');
    localStorage.setItem('skyprep-disclaimer-dismissed', '1');
});

if (localStorage.getItem('skyprep-disclaimer-dismissed') === '1') {
    disclaimerBanner.classList.add('dismissed');
}

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== LOCAL STORAGE =====
function getScores() {
    try {
        return JSON.parse(localStorage.getItem('skyprep-scores') || '{}');
    } catch { return {}; }
}

function saveScore(category, pct) {
    const scores = getScores();
    if (!scores[category] || pct > scores[category]) {
        scores[category] = pct;
    }
    localStorage.setItem('skyprep-scores', JSON.stringify(scores));
    updateProfileDisplay();
}

function updateProfileDisplay() {
    const scores = getScores();
    const categories = ['technisch', 'wiskunde', 'ruimtelijk', 'cijferreeksen', 'syllogismen', 'multistimuli', 'planning'];

    categories.forEach(cat => {
        const bar = document.getElementById(`bar-${cat}`);
        const pct = document.getElementById(`pct-${cat}`);
        const ind = document.getElementById(`ind-${cat}`);
        if (!bar || !pct || !ind) return;

        const val = scores[cat];
        if (val === undefined || val === null) {
            bar.style.width = '0%';
            bar.className = 'profile-bar';
            pct.textContent = '—';
            ind.textContent = 'Niet getest';
            ind.className = 'profile-indicator';
            return;
        }

        bar.style.width = val + '%';
        pct.textContent = val + '%';

        if (val < 50) {
            bar.className = 'profile-bar red';
            ind.className = 'profile-indicator red';
            ind.textContent = 'Oefening nodig';
        } else if (val < 75) {
            bar.className = 'profile-bar yellow';
            ind.className = 'profile-indicator yellow';
            ind.textContent = 'Gemiddeld';
        } else {
            bar.className = 'profile-bar green';
            ind.className = 'profile-indicator green';
            ind.textContent = 'Goed';
        }
    });

    categories.forEach(cat => {
        const el = document.getElementById(`count-${cat}`);
        if (!el) return;
        const val = scores[cat];
        el.textContent = val !== undefined ? `Beste: ${val}%` : '';
    });
}

document.getElementById('clearScores').addEventListener('click', () => {
    if (confirm('Weet je zeker dat je alle scores wilt wissen?')) {
        localStorage.removeItem('skyprep-scores');
        updateProfileDisplay();
    }
});

// ===== CATEGORY SWITCHING =====
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        currentTest = card.dataset.test;
        resetQuiz();
    });
});

// ===== TIMER =====
function startTimer(seconds) {
    clearInterval(timerInterval);
    timeLeft = seconds;
    const total = seconds;
    timerDisplay.classList.remove('hidden');
    updateTimerDisplay(total);

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(total);

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateTimerDisplay(total) {
    timerText.textContent = timeLeft;
    const pct = ((total - timeLeft) / total) * 100;
    timerPath.style.strokeDashoffset = pct;

    timerPath.classList.remove('warning', 'danger');
    if (timeLeft <= 5) timerPath.classList.add('danger');
    else if (timeLeft <= 10) timerPath.classList.add('warning');
}

function handleTimeout() {
    if (answered) return;
    answered = true;

    const data = quizData[currentTest];
    if (!data) return;
    const q = data.questions[currentQuestion];
    const buttons = answersEl.querySelectorAll('.answer-btn');

    buttons.forEach((btn, i) => {
        btn.classList.add('disabled');
        if (i === q.correct) btn.classList.add('timeout-correct');
    });

    feedbackEl.className = 'feedback timeout';
    feedbackEl.textContent = `Tijd om! Het juiste antwoord was: ${q.answers[q.correct]}. ${q.explanation}`;
    feedbackContainer.classList.remove('hidden');
}

// ===== QUIZ LOGIC =====
function resetQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    stopTimer();

    testComplete.classList.add('hidden');
    feedbackContainer.classList.add('hidden');
    multistimuliTestEl.classList.add('hidden');
    planningTestEl.classList.add('hidden');
    testBody.classList.remove('hidden');
    questionContainer.classList.remove('hidden');

    if (currentTest === 'multistimuli') {
        showMultiStimuliTest();
        return;
    }

    if (currentTest === 'planning') {
        showPlanningTest();
        return;
    }

    updateQuiz();
}

function updateQuiz() {
    const data = quizData[currentTest];
    if (!data) return;

    const total = data.questions.length;
    testTitle.textContent = data.title;
    testProgress.textContent = `Vraag ${currentQuestion + 1} / ${total}`;
    testScore.textContent = `Score: ${score}`;
    progressBar.style.width = ((currentQuestion / total) * 100) + '%';

    const q = data.questions[currentQuestion];
    questionText.textContent = q.text;

    if (q.visual === 'gears') {
        questionVisual.innerHTML = createGearsSVG();
    } else {
        questionVisual.innerHTML = '';
    }

    answersEl.innerHTML = '';
    q.answers.forEach((answer, i) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = `${String.fromCharCode(65 + i)}. ${answer}`;
        btn.addEventListener('click', () => selectAnswer(i));
        answersEl.appendChild(btn);
    });

    feedbackContainer.classList.add('hidden');
    answered = false;
    startTimer(data.timePerQuestion);
}

function selectAnswer(index) {
    if (answered) return;
    answered = true;
    stopTimer();

    const data = quizData[currentTest];
    const q = data.questions[currentQuestion];
    const buttons = answersEl.querySelectorAll('.answer-btn');

    buttons.forEach((btn, i) => {
        btn.classList.add('disabled');
        if (i === q.correct) btn.classList.add('correct');
        if (i === index && i !== q.correct) btn.classList.add('wrong');
    });

    if (index === q.correct) {
        score++;
        testScore.textContent = `Score: ${score}`;
        feedbackEl.className = 'feedback correct';
        feedbackEl.textContent = `Correct! ${q.explanation}`;
    } else {
        feedbackEl.className = 'feedback wrong';
        feedbackEl.textContent = `Helaas. ${q.explanation}`;
    }

    feedbackContainer.classList.remove('hidden');
}

nextQuestionBtn.addEventListener('click', () => {
    const data = quizData[currentTest];
    currentQuestion++;

    if (currentQuestion >= data.questions.length) {
        showComplete();
        return;
    }

    updateQuiz();
});

function showComplete() {
    stopTimer();
    const data = quizData[currentTest];
    const total = data.questions.length;
    const pct = Math.round((score / total) * 100);

    testBody.classList.add('hidden');
    testComplete.classList.remove('hidden');
    progressBar.style.width = '100%';

    finalScore.textContent = `Je scoorde ${score} van de ${total} (${pct}%)`;

    const breakdown = document.getElementById('scoreBreakdown');
    const color = pct < 50 ? 'red' : pct < 75 ? 'yellow' : 'green';
    const label = pct < 50 ? 'Oefening nodig' : pct < 75 ? 'Gemiddeld' : 'Goed niveau';

    breakdown.innerHTML = `
        <div class="score-bar-row">
            <span class="score-bar-label">${label}</span>
            <div class="score-bar-track">
                <div class="score-bar-fill ${color}" style="width: ${pct}%"></div>
            </div>
            <span class="score-bar-value">${pct}%</span>
        </div>`;

    saveScore(currentTest, pct);
}

document.getElementById('retryTest').addEventListener('click', resetQuiz);

document.getElementById('nextTest').addEventListener('click', () => {
    const allTests = ['technisch', 'wiskunde', 'ruimtelijk', 'cijferreeksen', 'syllogismen', 'multistimuli', 'planning'];
    const idx = allTests.indexOf(currentTest);
    const next = allTests[(idx + 1) % allTests.length];
    document.querySelector(`[data-test="${next}"]`).click();
});

resetTestBtn.addEventListener('click', resetQuiz);

// ===== GEAR SVG =====
function createGearsSVG() {
    return `
    <svg width="240" height="140" viewBox="0 0 240 140">
        <g transform="translate(70, 70)">
            <circle cx="0" cy="0" r="35" fill="none" stroke="#4dc4f0" stroke-width="2"/>
            <circle cx="0" cy="0" r="8" fill="#4dc4f0" opacity="0.3"/>
            <text x="0" y="4" text-anchor="middle" fill="#4dc4f0" font-size="12" font-weight="700">A</text>
            ${[0,45,90,135,180,225,270,315].map(a => {
                const rad = a * Math.PI / 180;
                return `<line x1="${Math.cos(rad)*30}" y1="${Math.sin(rad)*30}" x2="${Math.cos(rad)*40}" y2="${Math.sin(rad)*40}" stroke="#4dc4f0" stroke-width="4" stroke-linecap="round"/>`;
            }).join('')}
            <path d="M 15 -5 L 25 -5 L 20 -15 Z" fill="#4dc4f0" opacity="0.6"/>
        </g>
        <g transform="translate(160, 70)">
            <circle cx="0" cy="0" r="28" fill="none" stroke="#00d4aa" stroke-width="2"/>
            <circle cx="0" cy="0" r="7" fill="#00d4aa" opacity="0.3"/>
            <text x="0" y="4" text-anchor="middle" fill="#00d4aa" font-size="12" font-weight="700">B</text>
            ${[0,51.4,102.8,154.3,205.7,257.1,308.6].map(a => {
                const rad = a * Math.PI / 180;
                return `<line x1="${Math.cos(rad)*24}" y1="${Math.sin(rad)*24}" x2="${Math.cos(rad)*33}" y2="${Math.sin(rad)*33}" stroke="#00d4aa" stroke-width="4" stroke-linecap="round"/>`;
            }).join('')}
            <text x="0" y="50" text-anchor="middle" fill="#94a3b8" font-size="11">?</text>
        </g>
    </svg>`;
}

// ===== MULTI-STIMULI TEST =====
const MS_STIMULI = [
    { type: 'color', value: 'red', key: 'r', display: '', cssClass: 'color-red' },
    { type: 'color', value: 'green', key: 'g', display: '', cssClass: 'color-green' },
    { type: 'color', value: 'blue', key: 'b', display: '', cssClass: 'color-blue' },
    { type: 'direction', value: 'left', key: 'arrowleft', display: '←', cssClass: 'dir-left' },
    { type: 'direction', value: 'right', key: 'arrowright', display: '→', cssClass: 'dir-right' },
];

function showMultiStimuliTest() {
    testBody.classList.add('hidden');
    multistimuliTestEl.classList.remove('hidden');
    planningTestEl.classList.add('hidden');
    testComplete.classList.add('hidden');
    timerDisplay.classList.add('hidden');
    progressBar.style.width = '0%';

    testTitle.textContent = 'Kleur & Richting Reactie';
    testProgress.textContent = `Ronde 0 / ${msTotal}`;
    testScore.textContent = '';

    document.getElementById('msInstructions').classList.remove('hidden');
    document.getElementById('msArena').classList.add('hidden');
    document.getElementById('msResults').innerHTML = '';

    msRound = 0;
    msResults = [];
    msState = 'idle';

    if (msKeyHandler) document.removeEventListener('keydown', msKeyHandler);
}

document.getElementById('startMultiStimuli').addEventListener('click', () => {
    document.getElementById('msInstructions').classList.add('hidden');
    document.getElementById('msArena').classList.remove('hidden');
    msState = 'waiting';
    nextMsRound();
});

function nextMsRound() {
    if (msRound >= msTotal) {
        finishMultiStimuli();
        return;
    }

    const stimulus = document.getElementById('msStimulus');
    const feedback = document.getElementById('msFeedback');

    stimulus.className = 'ms-stimulus waiting';
    stimulus.textContent = '+';
    feedback.textContent = 'Maak je klaar...';
    feedback.className = 'ms-feedback info';
    msState = 'waiting';

    const delay = 800 + Math.random() * 2000;
    msTimeout = setTimeout(() => {
        msCurrentStimulus = MS_STIMULI[Math.floor(Math.random() * MS_STIMULI.length)];

        stimulus.className = `ms-stimulus ${msCurrentStimulus.cssClass}`;
        stimulus.textContent = msCurrentStimulus.display;
        feedback.textContent = '';
        msStartTime = performance.now();
        msState = 'active';

        if (msKeyHandler) document.removeEventListener('keydown', msKeyHandler);
        msKeyHandler = handleMsKey;
        document.addEventListener('keydown', msKeyHandler);
    }, delay);
}

function handleMsKey(e) {
    if (msState !== 'active') return;
    const key = e.key.toLowerCase();
    const validKeys = ['r', 'g', 'b', 'arrowleft', 'arrowright'];
    if (!validKeys.includes(key)) return;

    e.preventDefault();
    msState = 'result';
    document.removeEventListener('keydown', msKeyHandler);

    const time = Math.round(performance.now() - msStartTime);
    const correct = key === msCurrentStimulus.key;

    msResults.push({ time, correct, stimulus: msCurrentStimulus.value });

    const feedback = document.getElementById('msFeedback');
    if (correct) {
        feedback.textContent = `${time} ms`;
        feedback.className = 'ms-feedback correct';
    } else {
        feedback.textContent = `Fout! (${time} ms)`;
        feedback.className = 'ms-feedback wrong';
    }

    msRound++;
    testProgress.textContent = `Ronde ${msRound} / ${msTotal}`;
    updateMsResultsDisplay();

    setTimeout(nextMsRound, 1200);
}

function updateMsResultsDisplay() {
    const container = document.getElementById('msResults');
    container.innerHTML = `<div class="ms-results-grid">${msResults.map((r, i) => `
        <div class="ms-result-item ${r.correct ? '' : 'ms-wrong'}">
            <div class="ms-time">${r.correct ? r.time + 'ms' : 'Fout'}</div>
            <div class="ms-label">#${i + 1} ${r.stimulus}</div>
        </div>
    `).join('')}</div>`;
}

function finishMultiStimuli() {
    msState = 'done';
    if (msKeyHandler) document.removeEventListener('keydown', msKeyHandler);

    const correctResults = msResults.filter(r => r.correct);
    const accuracy = Math.round((correctResults.length / msResults.length) * 100);
    const avgTime = correctResults.length > 0
        ? Math.round(correctResults.reduce((a, b) => a + b.time, 0) / correctResults.length)
        : 0;
    const bestTime = correctResults.length > 0 ? Math.min(...correctResults.map(r => r.time)) : 0;

    let rating = '';
    if (accuracy >= 90 && avgTime < 400) rating = 'Uitstekend!';
    else if (accuracy >= 75 && avgTime < 500) rating = 'Goed niveau';
    else if (accuracy >= 60) rating = 'Gemiddeld';
    else rating = 'Meer oefening nodig';

    document.getElementById('msArena').classList.add('hidden');
    const container = document.getElementById('msResults');
    container.innerHTML = `
        <div class="ms-summary">
            <h4 style="color: var(--text-heading); margin-bottom: 12px;">Resultaat</h4>
            <p style="color: var(--text-muted);">
                Nauwkeurigheid: <strong style="color: var(--text-heading)">${accuracy}%</strong>
                (${correctResults.length}/${msResults.length})<br>
                Gem. reactietijd: <strong style="color: var(--text-heading)">${avgTime} ms</strong><br>
                Beste tijd: <strong style="color: var(--text-heading)">${bestTime} ms</strong><br>
                <span style="font-size: 0.85rem; margin-top: 8px; display: block">${rating}</span>
            </p>
            <button class="btn btn-primary" style="margin-top: 16px" onclick="showMultiStimuliTest()">Opnieuw</button>
        </div>`;

    saveScore('multistimuli', accuracy);
}

// ===== PLANNING TEST =====
function showPlanningTest() {
    testBody.classList.add('hidden');
    multistimuliTestEl.classList.add('hidden');
    planningTestEl.classList.remove('hidden');
    testComplete.classList.add('hidden');
    timerDisplay.classList.add('hidden');

    testTitle.textContent = 'Planning';
    testProgress.textContent = `Opdracht ${currentPlanningExercise + 1} / ${planningExercises.length}`;
    testScore.textContent = '';
    progressBar.style.width = ((currentPlanningExercise / planningExercises.length) * 100) + '%';

    planningSelections = {};
    const exercise = planningExercises[currentPlanningExercise];

    document.getElementById('planningScenario').innerHTML = `
        <h4>${exercise.title}</h4>
        <p>${exercise.description}</p>
        <ul>${exercise.rules.map(r => `<li>${r}</li>`).join('')}</ul>
    `;

    renderPlanningGrid(exercise);
    document.getElementById('planningFeedback').classList.add('hidden');
    document.getElementById('planningFeedback').textContent = '';
}

function renderPlanningGrid(exercise) {
    const grid = document.getElementById('planningGrid');
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = `120px repeat(${exercise.timeSlots.length}, 1fr)`;

    const headerEmpty = document.createElement('div');
    headerEmpty.className = 'planning-cell header';
    headerEmpty.textContent = 'Taak / Tijd';
    grid.appendChild(headerEmpty);

    exercise.timeSlots.forEach(slot => {
        const cell = document.createElement('div');
        cell.className = 'planning-cell header';
        cell.textContent = slot;
        grid.appendChild(cell);
    });

    exercise.taskLabels.forEach((task, rowIndex) => {
        const label = document.createElement('div');
        label.className = 'planning-cell task-label';
        label.textContent = task;
        grid.appendChild(label);

        exercise.timeSlots.forEach((_, colIndex) => {
            const cell = document.createElement('div');
            cell.className = 'planning-cell selectable';
            cell.dataset.row = rowIndex;
            cell.dataset.col = colIndex;

            const key = `${rowIndex}-${colIndex}`;
            cell.addEventListener('click', () => {
                if (cell.classList.contains('correct-cell') || cell.classList.contains('wrong-cell')) return;
                if (planningSelections[key]) {
                    delete planningSelections[key];
                    cell.classList.remove('selected');
                    cell.textContent = '';
                } else {
                    planningSelections[key] = true;
                    cell.classList.add('selected');
                    cell.textContent = '✓';
                }
            });

            grid.appendChild(cell);
        });
    });
}

document.getElementById('checkPlanning').addEventListener('click', () => {
    const exercise = planningExercises[currentPlanningExercise];
    const solution = exercise.solution;
    let correct = true;

    const cells = document.getElementById('planningGrid').querySelectorAll('.selectable');
    cells.forEach(cell => {
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        const isSelected = !!planningSelections[`${row}-${col}`];
        const shouldBeSelected = solution[row][col] === 1;

        if (isSelected && shouldBeSelected) {
            cell.classList.add('correct-cell');
        } else if (isSelected && !shouldBeSelected) {
            cell.classList.add('wrong-cell');
            correct = false;
        } else if (!isSelected && shouldBeSelected) {
            cell.classList.add('wrong-cell');
            cell.textContent = '✗';
            correct = false;
        }
    });

    const fb = document.getElementById('planningFeedback');
    fb.classList.remove('hidden');
    if (correct) {
        fb.className = 'planning-feedback feedback correct';
        fb.textContent = 'Correct! ' + exercise.solutionDescription;
    } else {
        fb.className = 'planning-feedback feedback wrong';
        fb.textContent = 'Niet helemaal goed. Oplossing: ' + exercise.solutionDescription;
    }
});

document.getElementById('resetPlanning').addEventListener('click', () => {
    planningSelections = {};
    showPlanningTest();
});

document.getElementById('nextPlanningExercise').addEventListener('click', () => {
    currentPlanningExercise = (currentPlanningExercise + 1) % planningExercises.length;
    planningSelections = {};
    showPlanningTest();
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== INIT =====
updateProfileDisplay();
resetQuiz();
