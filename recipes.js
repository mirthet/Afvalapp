'use strict';
const library=[
['Ontbijt','Skyr met havermout en bessen',400,34,53,6,['250 g skyr naturel','45 g havermout','100 g blauwe bessen','10 g honing'],'Meng alles in een kom. Laat eventueel een nacht in de koelkast staan.'],
['Ontbijt','Banaan-havermoutpannenkoeken',465,27,62,12,['1 banaan','2 eieren','40 g havermout','100 g magere kwark'],'Mix banaan, eieren en havermout. Bak kleine pannenkoeken in een antiaanbakpan en serveer met kwark.'],
['Ontbijt','Volkoren toast met ei',405,23,37,18,['2 volkoren boterhammen','2 eieren','50 g avocado','tomaat'],'Rooster brood, bak de eieren en beleg met avocado en tomaat.'],
['Ontbijt','Overnight oats met appel',445,29,59,10,['45 g havermout','200 g skyr','100 ml halfvolle melk','1 kleine appel','kaneel'],'Meng alles behalve appel en zet een nacht koud. Voeg appel en kaneel toe.'],
['Lunch','Kipwraps met yoghurtsaus',565,42,63,16,['2 volkoren wraps','120 g kipfilet','100 g sla en komkommer','50 g yoghurt','5 g olie'],'Bak de gekruide kip in olie. Vul de wraps met groente, kip en yoghurt.'],
['Lunch','Tonijnsandwich',480,37,52,13,['3 volkoren boterhammen','100 g tonijn op water, uitgelekt','30 g yoghurt','15 g mayonaise','komkommer'],'Meng tonijn met yoghurt en mayonaise. Beleg brood met komkommer en tonijnsalade.'],
['Lunch','Couscoussalade met feta',575,23,70,23,['70 g droge couscous','60 g feta','100 g kikkererwten, uitgelekt','150 g komkommer en paprika','citroen'],'Bereid couscous volgens verpakking. Meng met overige ingrediënten en citroensap.'],
['Lunch','Tosti kipfilet en kaas',410,28,40,15,['2 volkoren boterhammen','50 g kipfilet beleg','40 g kaas','tomaat'],'Beleg het brood en grill tot de kaas gesmolten is.'],
['Tussendoor','Kwark met appel',205,21,28,1,['200 g magere kwark','1 appel','kaneel'],'Snijd de appel en meng met kwark en kaneel.'],
['Tussendoor','Hummus met crackers',240,8,32,9,['3 volkoren crackers','50 g hummus','100 g wortel'],'Serveer de crackers en wortel met hummus.'],
['Tussendoor','Banaan met pindakaas',200,5,28,8,['1 banaan','15 g pindakaas'],'Snijd banaan in plakjes en serveer met pindakaas.'],
['Tussendoor','Yoghurt met chocolade',225,22,18,8,['200 g skyr','15 g pure chocolade','aardbeien'],'Hak chocolade en meng met skyr en aardbeien.'],
['Avondeten','Kip met aardappeltjes en broccoli',700,55,72,21,['180 g kipfilet','300 g aardappelen','250 g broccoli','15 g olie','50 g yoghurt'],'Kruid kip en aardappelen. Rooster aardappelen op 200 °C tot gaar, bak kip volledig gaar en kook broccoli. Serveer met yoghurtsaus.'],
['Avondeten','Rijst met kip en wokgroente',730,50,91,19,['90 g droge rijst','150 g kipfilet','250 g wokgroente','15 g olie','sojasaus'],'Kook rijst. Bak kip gaar, wok de groente en voeg sojasaus toe.'],
['Avondeten','Chili sin carne',690,27,105,17,['75 g droge rijst','150 g kidneybonen, uitgelekt','100 g mais','200 g tomatenblokjes','10 g olie','paprika en chilikruiden'],'Kook rijst. Bak paprika in olie, voeg bonen, mais en tomaten toe en laat 15 minuten sudderen.'],
['Avondeten','Zalm met aardappel en sperziebonen',720,42,67,31,['150 g zalm','300 g aardappelen','250 g sperziebonen','10 g olie','citroen'],'Rooster aardappelen, bak de zalm gaar en kook sperziebonen. Breng op smaak met citroen.'],
['Avondeten','Mexicaanse wraps',785,48,82,29,['2 volkoren wraps','125 g mager rundergehakt','100 g bonen, uitgelekt','150 g paprika en ui','25 g cheddar','salsa'],'Bak gehakt volledig gaar met groente en kruiden. Voeg bonen toe, vul wraps en serveer met kaas en salsa.'],
['Avondeten','Krokante gnocchi met kip',730,48,87,20,['200 g gnocchi','150 g kipfilet','200 g courgette en paprika','10 g olie','15 g Parmezaanse kaas'],'Meng gnocchi met wat olie en bak volgens verpakking of in airfryer tot krokant. Bak kip volledig gaar met groente en serveer met kaas.']
].map((r,i)=>({id:'lib-'+i,category:r[0],food:r[1],k:r[2],p:r[3],c:r[4],f:r[5],ingredients:r[6],directions:r[7],estimate:true}));
