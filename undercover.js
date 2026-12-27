'use strict';

// ── Word Pairs (150 per category) ────────────────────────────────────────────
const WORD_BANK = {
  '🍕 Food': [
    ['Pizza','Calzone'],['Burger','Hot Dog'],['Sushi','Sashimi'],['Ice Cream','Sorbet'],
    ['Coffee','Tea'],['Pasta','Noodles'],['Sandwich','Wrap'],['Chocolate','Cocoa'],
    ['Donut','Bagel'],['Pancake','Waffle'],['Popcorn','Chips'],['Cake','Muffin'],
    ['Steak','Pork Chop'],['Lemonade','Orange Juice'],['Wine','Beer'],
    ['Taco','Burrito'],['Croissant','Danish'],['Yogurt','Kefir'],['Honey','Maple Syrup'],
    ['Bacon','Ham'],['Salmon','Tuna'],['Shrimp','Lobster'],['Apple','Pear'],
    ['Orange','Tangerine'],['Strawberry','Raspberry'],['Mango','Papaya'],
    ['Pineapple','Coconut'],['Banana','Plantain'],['Grape','Cherry'],['Lemon','Lime'],
    ['Avocado','Guacamole'],['Broccoli','Cauliflower'],['Carrot','Parsnip'],
    ['Potato','Sweet Potato'],['Tomato','Red Pepper'],['Onion','Leek'],
    ['Garlic','Ginger'],['Mushroom','Truffle'],['Bread','Baguette'],['Rice','Quinoa'],
    ['Oatmeal','Granola'],['Peanut Butter','Almond Butter'],['Jam','Marmalade'],
    ['Ketchup','Mustard'],['Mayonnaise','Aioli'],['Hot Sauce','Chili Paste'],
    ['Olive Oil','Sesame Oil'],['Sugar','Stevia'],['Vanilla','Cinnamon'],
    ['Tiramisu','Panna Cotta'],['Brownie','Cookie'],['Cheesecake','Tart'],
    ['Pudding','Mousse'],['Crepe','Blini'],['Falafel','Hummus'],['Kebab','Shawarma'],
    ['Dumplings','Wontons'],['Ramen','Pho'],['Gyoza','Spring Roll'],
    ['Nachos','Tortilla Chips'],['Candy','Gummy Bears'],['Fudge','Caramel'],
    ['Espresso','Americano'],['Latte','Cappuccino'],['Hot Chocolate','Chai'],
    ['Smoothie','Milkshake'],['Cocktail','Mocktail'],['Whiskey','Bourbon'],
    ['Vodka','Gin'],['Champagne','Prosecco'],['Fried Chicken','Fried Fish'],
    ['French Fries','Onion Rings'],['Quesadilla','Enchilada'],['Pad Thai','Lo Mein'],
    ['Curry','Stew'],['Lasagna','Moussaka'],['Quiche','Frittata'],['Pesto','Marinara'],
    ['Alfredo','Carbonara'],['Gnocchi','Pierogi'],['Couscous','Bulgur'],
    ['Lentils','Chickpeas'],['Tofu','Tempeh'],['Brie','Camembert'],
    ['Cheddar','Gouda'],['Parmesan','Pecorino'],['Mozzarella','Burrata'],
    ['Feta','Halloumi'],['Sour Cream','Crème Fraîche'],['Almond Milk','Oat Milk'],
    ['Kimchi','Sauerkraut'],['Pickles','Olives'],['Anchovies','Sardines'],
    ['Oysters','Clams'],['Scallops','Mussels'],['Tilapia','Sea Bass'],
    ['Truffle Fries','Sweet Potato Fries'],['Acai Bowl','Pitaya Bowl'],
    ['Chia Pudding','Overnight Oats'],['Pita','Lavash'],['Naan','Roti'],
    ['Bao Bun','Steamed Bun'],['Mochi','Daifuku'],['Eclair','Profiterole'],
    ['Macaron','Meringue'],['Crème Brûlée','Flan'],['Baklava','Halva'],
    ['Churros','Funnel Cake'],['Waffle Cone','Sugar Cone'],['Gelato','Frozen Yogurt'],
    ['Pretzels','Breadsticks'],['Beef Jerky','Pepperoni'],['Spam','Bologna'],
    ['Liver Pâté','Rillettes'],['Prosciutto','Salami'],['Pepperoni','Chorizo'],
    ['Bratwurst','Kielbasa'],['Frankfurter','Wiener'],['Black Pudding','White Pudding'],
    ['Risotto','Paella'],['Biryani','Pilaf'],['Tagine','Couscous Dish'],
    ['Bibimbap','Donburi'],['Shakshuka','Eggs Benedict'],['Croque Monsieur','Monte Cristo'],
    ['Club Sandwich','BLT'],['Caesar Salad','Greek Salad'],['Caprese','Bruschetta'],
    ['Tom Yum','Miso Soup'],['Borscht','Gazpacho'],['French Onion Soup','Clam Chowder'],
    ['Beef Wellington','Coq au Vin'],['Duck Confit','Foie Gras'],['Escargot','Frog Legs'],
    ['Ceviche','Poke Bowl'],['Paella','Bouillabaisse'],['Jerk Chicken','Tandoori Chicken'],
    ['Schnitzel','Wiener Schnitzel'],['Pierogi','Varenyky'],['Pelmeni','Ravioli'],
    ['Empanada','Pasty'],['Samosa','Spring Roll'],['Dolma','Sarma'],
    ['Moussaka','Ratatouille'],['Shakshuka','Huevos Rancheros'],['Pozole','Menudo'],
    ['Poutine','Disco Fries'],['Banh Mi','Bánh Cuốn'],['Kimchi Fried Rice','Nasi Goreng'],
    ['Pad See Ew','Drunken Noodles'],['Massaman Curry','Rendang'],['Vindaloo','Tikka Masala'],
    ['Butter Chicken','Chicken Korma'],['Palak Paneer','Saag'],['Dal','Lentil Soup'],
    ['Natto','Miso'],['Tempura','Katsu'],['Udon','Soba'],['Onigiri','Omusubi'],
    ['Maki Roll','Hand Roll'],['Nigiri','Temaki'],['Takoyaki','Okonomiyaki'],
  ],
  '🐾 Animals': [
    ['Dog','Wolf'],['Cat','Leopard'],['Shark','Dolphin'],['Eagle','Hawk'],
    ['Horse','Donkey'],['Rabbit','Hamster'],['Crocodile','Alligator'],['Penguin','Seal'],
    ['Elephant','Rhino'],['Tiger','Lion'],['Owl','Bat'],['Frog','Toad'],
    ['Butterfly','Moth'],['Lobster','Crab'],['Gorilla','Chimpanzee'],
    ['Bear','Panda'],['Zebra','Horse'],['Giraffe','Camel'],['Kangaroo','Wallaby'],
    ['Koala','Wombat'],['Flamingo','Heron'],['Parrot','Macaw'],['Toucan','Hornbill'],
    ['Peacock','Pheasant'],['Swan','Goose'],['Duck','Drake'],['Hen','Rooster'],
    ['Ostrich','Emu'],['Crow','Raven'],['Sparrow','Finch'],['Robin','Swallow'],
    ['Hummingbird','Kingfisher'],['Woodpecker','Nuthatch'],['Pelican','Albatross'],
    ['Puffin','Gannet'],['Stork','Crane'],['Vulture','Condor'],['Falcon','Kestrel'],
    ['Snake','Lizard'],['Turtle','Tortoise'],['Gecko','Iguana'],['Chameleon','Anole'],
    ['Komodo Dragon','Monitor Lizard'],['Cobra','Viper'],['Python','Boa'],
    ['Rattlesnake','Copperhead'],['Sea Turtle','Leatherback'],['Salmon','Trout'],
    ['Clownfish','Angelfish'],['Goldfish','Koi'],['Catfish','Carp'],
    ['Pufferfish','Blowfish'],['Swordfish','Marlin'],['Seahorse','Sea Dragon'],
    ['Octopus','Squid'],['Jellyfish','Sea Anemone'],['Starfish','Sea Urchin'],
    ['Cheetah','Pronghorn'],['Leopard','Jaguar'],['Puma','Cougar'],['Lynx','Bobcat'],
    ['Ocelot','Serval'],['Fox','Coyote'],['Hyena','Wild Dog'],['Jackal','Dingo'],
    ['Meerkat','Mongoose'],['Raccoon','Coati'],['Skunk','Badger'],['Otter','Mink'],
    ['Ferret','Weasel'],['Porcupine','Hedgehog'],['Squirrel','Chipmunk'],
    ['Beaver','Muskrat'],['Capybara','Guinea Pig'],['Armadillo','Pangolin'],
    ['Sloth','Anteater'],['Hippopotamus','Walrus'],['Manatee','Dugong'],
    ['Narwhal','Beluga'],['Orca','Blue Whale'],['Manta Ray','Stingray'],
    ['Hammerhead','Great White'],['Spider','Scorpion'],['Tarantula','Black Widow'],
    ['Praying Mantis','Stick Insect'],['Ladybug','Beetle'],['Firefly','Glowworm'],
    ['Dragonfly','Damselfly'],['Bee','Wasp'],['Ant','Termite'],['Grasshopper','Locust'],
    ['Caterpillar','Larva'],['Millipede','Centipede'],['Snail','Slug'],
    ['Yak','Buffalo'],['Bison','Moose'],['Elk','Caribou'],['Reindeer','Red Deer'],
    ['Ibex','Chamois'],['Bighorn Sheep','Mountain Goat'],['Warthog','Boar'],
    ['Llama','Alpaca'],['Bactrian Camel','Dromedary'],['Oryx','Eland'],
    ['Wildebeest','Springbok'],['Impala','Gazelle'],['Kudu','Waterbuck'],
    ['Mule','Hinny'],['Labrador','Golden Retriever'],['Poodle','Bichon Frise'],
    ['Bulldog','Boxer'],['Husky','Malamute'],['German Shepherd','Belgian Malinois'],
    ['Siamese Cat','Burmese Cat'],['Persian Cat','Angora Cat'],['Maine Coon','Norwegian Forest Cat'],
    ['Doberman','Rottweiler'],['Greyhound','Whippet'],['Dachshund','Basset Hound'],
    ['Chihuahua','Yorkshire Terrier'],['Great Dane','Irish Wolfhound'],['Pug','French Bulldog'],
    ['Border Collie','Australian Shepherd'],['Cockatiel','Budgerigar'],
    ['African Grey','Cockatoo'],['Lovebird','Parakeet'],['Canary','Finch Bird'],
    ['Axolotl','Mudpuppy'],['Platypus','Echidna'],['Quoll','Tasmanian Devil'],
    ['Numbat','Bilby'],['Cassowary','Rhea'],['Kiwi','Kakapo'],['Tuatara','Skink'],
    ['Viper','Adder'],['King Cobra','Mamba'],['Anaconda','Reticulated Python'],
    ['Bald Eagle','Golden Eagle'],['Harpy Eagle','Philippine Eagle'],
    ['Barn Owl','Snowy Owl'],['Great Horned Owl','Screech Owl'],
    ['Arctic Fox','Fennec Fox'],['Red Fox','Gray Fox'],
    ['Brown Bear','Grizzly Bear'],['Polar Bear','Black Bear'],
    ['Jaguar','Clouded Leopard'],['Snow Leopard','Amur Leopard'],
    ['Mandrill','Baboon'],['Proboscis Monkey','Howler Monkey'],
    ['Ring-tailed Lemur','Aye-aye'],['Galago','Tarsier'],
    ['Sperm Whale','Humpback Whale'],['Fin Whale','Blue Whale'],
    ['Bottlenose Dolphin','Spinner Dolphin'],['Common Dolphin','Risso Dolphin'],
  ],
  '🏖️ Places': [
    ['Beach','Lake'],['Hospital','Clinic'],['Prison','Police Station'],
    ['Cinema','Theater'],['School','University'],['Gym','Spa'],
    ['Airport','Train Station'],['Museum','Gallery'],['Restaurant','Cafe'],
    ['Hotel','Hostel'],['Park','Garden'],['Stadium','Arena'],
    ['Bank','ATM'],['Church','Temple'],['Casino','Arcade'],
    ['Supermarket','Convenience Store'],['Pharmacy','Hospital'],
    ['Barbershop','Hair Salon'],['Laundromat','Dry Cleaner'],
    ['Gas Station','Car Wash'],['Post Office','Courier Hub'],
    ['Library','Bookstore'],['Zoo','Aquarium'],['Amusement Park','Water Park'],
    ['Ski Resort','Mountain Lodge'],['Campsite','RV Park'],
    ['Marina','Harbor'],['Lighthouse','Watchtower'],['Pier','Dock'],
    ['Subway','Bus Terminal'],['Toll Booth','Checkpoint'],
    ['Embassy','Consulate'],['Courthouse','City Hall'],['Town Hall','Capitol'],
    ['Fire Station','Police Station'],['Ambulance Bay','Emergency Room'],
    ['Factory','Warehouse'],['Office','Co-working Space'],
    ['Data Center','Server Farm'],['Broadcast Studio','Recording Studio'],
    ['Art Studio','Photography Studio'],['Dance Studio','Yoga Studio'],
    ['Climbing Gym','Bouldering Center'],['Bowling Alley','Billiard Hall'],
    ['Golf Course','Driving Range'],['Tennis Court','Squash Court'],
    ['Swimming Pool','Hot Tub'],['Sauna','Steam Room'],
    ['Nightclub','Bar'],['Lounge','Speakeasy'],['Comedy Club','Jazz Club'],
    ['Concert Hall','Opera House'],['Ballet Theater','Puppet Theater'],
    ['Convention Center','Exhibition Hall'],['Trade Fair','Farmers Market'],
    ['Flea Market','Antique Shop'],['Pawn Shop','Thrift Store'],
    ['Car Dealership','Motorcycle Shop'],['Bike Shop','Skateboard Shop'],
    ['Pet Shop','Vet Clinic'],['Florist','Nursery'],['Bakery','Patisserie'],
    ['Butcher','Fish Market'],['Deli','Charcuterie'],
    ['Winery','Brewery'],['Distillery','Cidery'],
    ['Vineyard','Orchard'],['Farm','Ranch'],
    ['Desert','Savanna'],['Rainforest','Jungle'],['Tundra','Taiga'],
    ['Coral Reef','Seagrass Bed'],['Mangrove','Estuary'],
    ['Volcano','Geyser'],['Canyon','Ravine'],['Cliff','Bluff'],
    ['Cave','Cavern'],['Glacier','Ice Field'],['Iceberg','Ice Sheet'],
    ['Waterfall','Rapids'],['River','Creek'],['Lake','Reservoir'],
    ['Pond','Swamp'],['Wetland','Marsh'],['Delta','Floodplain'],
    ['Mountain','Hill'],['Valley','Gorge'],['Plateau','Mesa'],
    ['Island','Atoll'],['Peninsula','Cape'],['Gulf','Bay'],
    ['Strait','Channel'],['Ocean','Sea'],['Lagoon','Cove'],
    ['Village','Hamlet'],['Town','Borough'],['City','Metropolis'],
    ['Suburb','Township'],['Ghetto','Slum'],['Shantytown','Favela'],
    ['Skyscraper','Tower'],['Apartment Block','Condominium'],
    ['Mansion','Estate'],['Cabin','Chalet'],['Igloo','Yurt'],
    ['Treehouse','Houseboat'],['Bunker','Shelter'],['Fortress','Castle'],
    ['Ruins','Excavation Site'],['Archaeological Site','Heritage Site'],
    ['World Heritage Site','National Monument'],['National Park','Nature Reserve'],
    ['Wildlife Sanctuary','Marine Preserve'],['Botanical Garden','Arboretum'],
    ['Observatory','Planetarium'],['Science Center','Aquarium'],
    ['Space Center','Launch Pad'],['Military Base','Naval Station'],
    ['Refugee Camp','Settlement'],['Checkpoint','Border Crossing'],
    ['Quarantine Zone','Isolation Ward'],['Research Station','Field Camp'],
    ['Submarine Base','Aircraft Carrier'],['Helipad','Control Tower'],
    ['Stock Exchange','Trading Floor'],['Auction House','Art Dealer'],
    ['Law Firm','Notary Office'],['Accounting Firm','Tax Office'],
    ['Tattoo Parlor','Piercing Studio'],['Escape Room','Haunted House'],
  ],
  '🎸 Objects': [
    ['Guitar','Violin'],['Car','Motorcycle'],['Phone','Tablet'],
    ['Camera','Telescope'],['Candle','Torch'],['Umbrella','Raincoat'],
    ['Clock','Watch'],['Knife','Scissors'],['Chair','Stool'],
    ['Brush','Comb'],['Mirror','Window'],['Map','Compass'],
    ['Ladder','Stairs'],['Soap','Shampoo'],['Pillow','Blanket'],
    ['Lamp','Lantern'],['Fan','Air Conditioner'],['Refrigerator','Freezer'],
    ['Microwave','Oven'],['Toaster','Waffle Iron'],['Blender','Food Processor'],
    ['Kettle','Coffee Maker'],['Rice Cooker','Slow Cooker'],
    ['Dishwasher','Washing Machine'],['Dryer','Iron'],['Vacuum','Mop'],
    ['Broom','Dustpan'],['Bucket','Watering Can'],['Hose','Sprinkler'],
    ['Shovel','Rake'],['Hammer','Mallet'],['Screwdriver','Wrench'],
    ['Drill','Circular Saw'],['Nail','Screw'],['Bolt','Rivet'],
    ['Tape Measure','Ruler'],['Level','Plumb Bob'],['Sandpaper','Grinder'],
    ['Paintbrush','Roller'],['Palette','Canvas'],['Easel','Drawing Board'],
    ['Pencil','Pen'],['Marker','Highlighter'],['Eraser','Correction Fluid'],
    ['Notebook','Sketchbook'],['Binder','Folder'],['Stapler','Hole Punch'],
    ['Paper Clip','Binder Clip'],['Tape','Glue'],['Scissors','Cutter'],
    ['Ruler','Protractor'],['Calculator','Abacus'],['Typewriter','Printer'],
    ['Scanner','Fax Machine'],['Projector','Screen'],['Speaker','Headphones'],
    ['Microphone','Recorder'],['Remote Control','Game Controller'],
    ['Keyboard','Mouse'],['Monitor','Laptop'],['Hard Drive','USB Drive'],
    ['Battery','Charger'],['Extension Cord','Power Strip'],
    ['Light Bulb','LED Strip'],['Switch','Dimmer'],['Socket','Plug'],
    ['Thermometer','Barometer'],['Scale','Weight'],['Stethoscope','Blood Pressure Cuff'],
    ['Syringe','IV Drip'],['Bandage','Cast'],['Crutches','Wheelchair'],
    ['Glasses','Magnifying Glass'],['Contact Lens','Monocle'],
    ['Hearing Aid','Earplug'],['Mask','Respirator'],['Gloves','Mittens'],
    ['Hat','Cap'],['Helmet','Hard Hat'],['Belt','Suspenders'],
    ['Tie','Bow Tie'],['Scarf','Shawl'],['Jacket','Coat'],
    ['Shoe','Boot'],['Sandal','Slipper'],['Sock','Stocking'],
    ['Backpack','Suitcase'],['Purse','Wallet'],['Briefcase','Laptop Bag'],
    ['Necklace','Bracelet'],['Ring','Earring'],['Brooch','Pin'],
    ['Watch','Smartwatch'],['Sunglasses','Goggles'],['Tiara','Crown'],
    ['Flag','Banner'],['Poster','Sign'],['Frame','Easel'],
    ['Vase','Bowl'],['Plate','Tray'],['Cup','Mug'],['Glass','Tumbler'],
    ['Fork','Chopsticks'],['Spoon','Ladle'],['Knife','Spatula'],
    ['Pot','Pan'],['Wok','Skillet'],['Colander','Strainer'],
    ['Cutting Board','Chopping Block'],['Rolling Pin','Dough Scraper'],
    ['Whisk','Beater'],['Grater','Peeler'],['Can Opener','Bottle Opener'],
    ['Corkscrew','Wine Key'],['Mortar and Pestle','Spice Grinder'],
    ['Thermometer','Timer'],['Measuring Cup','Measuring Spoon'],
    ['Mixing Bowl','Salad Spinner'],['Baking Sheet','Muffin Tin'],
    ['Loaf Pan','Springform Pan'],['Ramekin','Soufflé Dish'],
    ['Piano','Keyboard'],['Drum','Bongo'],['Trumpet','Trombone'],
    ['Flute','Recorder'],['Harp','Lute'],['Banjo','Ukulele'],
    ['Accordion','Concertina'],['Saxophone','Clarinet'],['Cello','Double Bass'],
    ['Xylophone','Marimba'],['Tambourine','Triangle'],['Harmonica','Kazoo'],
  ],
  '⚽ Sports': [
    ['Football','Rugby'],['Basketball','Volleyball'],['Tennis','Badminton'],
    ['Swimming','Diving'],['Boxing','Wrestling'],['Golf','Croquet'],
    ['Skiing','Snowboarding'],['Cycling','Running'],['Baseball','Softball'],
    ['Surfing','Wakeboarding'],['Archery','Darts'],['Gymnastics','Acrobatics'],
    ['Fencing','Karate'],['Rowing','Kayaking'],['Climbing','Hiking'],
    ['Soccer','Futsal'],['Ice Hockey','Field Hockey'],['Water Polo','Polo'],
    ['Cricket','Rounders'],['Lacrosse','Hurling'],['Handball','Netball'],
    ['Table Tennis','Squash'],['Racquetball','Paddleball'],
    ['Judo','Taekwondo'],['Kung Fu','Aikido'],['Muay Thai','Kickboxing'],
    ['Jiu-Jitsu','Sambo'],['Sumo','Greco-Roman Wrestling'],
    ['Weightlifting','Powerlifting'],['CrossFit','Calisthenics'],
    ['Triathlon','Duathlon'],['Marathon','Ultra Marathon'],
    ['Sprint','Hurdles'],['Long Jump','High Jump'],['Triple Jump','Pole Vault'],
    ['Shot Put','Discus'],['Javelin','Hammer Throw'],['Decathlon','Heptathlon'],
    ['Biathlon','Pentathlon'],['Equestrian','Polo'],['Show Jumping','Dressage'],
    ['Synchronized Swimming','Artistic Swimming'],['Water Skiing','Wakesurfing'],
    ['Kitesurfing','Windsurfing'],['Sailing','Yachting'],['Canoeing','Rafting'],
    ['Bobsled','Luge'],['Skeleton','Toboggan'],['Speed Skating','Figure Skating'],
    ['Curling','Shuffleboard'],['Ice Dancing','Pairs Skating'],
    ['Moguls','Freestyle Skiing'],['Ski Jumping','Ski Flying'],
    ['Slalom','Giant Slalom'],['Downhill','Super-G'],
    ['Mountain Biking','BMX'],['Road Cycling','Track Cycling'],
    ['Motocross','Supercross'],['Formula 1','IndyCar'],['NASCAR','Rally'],
    ['Drag Racing','Karting'],['Motorcycle Racing','Superbike'],
    ['Skateboarding','Longboarding'],['Inline Skating','Roller Derby'],
    ['Parkour','Free Running'],['Acrobatics','Trampoline'],
    ['Skydiving','Base Jumping'],['Paragliding','Hang Gliding'],
    ['Bungee Jumping','Zip Lining'],['Rock Climbing','Ice Climbing'],
    ['Rappelling','Canyoning'],['Caving','Spelunking'],
    ['Fishing','Ice Fishing'],['Hunting','Falconry'],['Archery','Crossbow'],
    ['Paintball','Airsoft'],['Laser Tag','Go-Karting'],
    ['Chess Boxing','Kabaddi'],['Sepak Takraw','Capoeira'],
    ['Netball','Korfball'],['Ultimate Frisbee','Disc Golf'],
    ['Bocce Ball','Pétanque'],['Curling','Lawn Bowling'],
    ['Shuffleboard','Cornhole'],['Horseshoes','Ring Toss'],
    ['Billiards','Snooker'],['Pool','Carom'],['Darts','Axe Throwing'],
    ['Bowling','Candlepin Bowling'],['Ten-Pin Bowling','Duck Pin Bowling'],
    ['Foosball','Air Hockey'],['Table Football','Bagatelle'],
    ['Fencing','Kendo'],['HEMA','Larping'],
    ['Synchronized Diving','Platform Diving'],['Freediving','Spearfishing'],
    ['Waterskiing','Barefoot Skiing'],['Wakeboarding','Kneeboarding'],
    ['Surfing','Bodysurfing'],['Bodyboarding','Skimboarding'],
    ['Stand-Up Paddleboarding','Outrigger Canoe'],['Dragon Boat','Canoe Polo'],
    ['Beach Volleyball','Snow Volleyball'],['Beach Soccer','Beach Rugby'],
    ['Touch Rugby','Flag Football'],['Street Basketball','3×3 Basketball'],
    ['Freestyle Swimming','Open Water Swimming'],['Synchronized Swimming','Solo Swimming'],
    ['Breaststroke','Backstroke'],['Butterfly','Freestyle'],
    ['Triathlon','Aquathlon'],['Swimrun','Open Water Triathlon'],
    ['Mountain Triathlon','Winter Triathlon'],['Duathlon','Aquabike'],
    ['Obstacle Course','Ninja Warrior'],['Tough Mudder','Spartan Race'],
    ['CrossFit Games','Reebok Fit'],['Hyrox','Deka Fit'],
    ['Powerlifting','Olympic Weightlifting'],['Strongman','Highland Games'],
    ['Arm Wrestling','Tug of War'],['Log Toss','Stone Put'],
    ['Greco-Roman','Freestyle Wrestling'],['Sumo','Mongolian Wrestling'],
  ],
  '🎬 Entertainment': [
    ['Movie','TV Show'],['Concert','Festival'],['Magic Show','Circus'],
    ['Video Game','Board Game'],['Podcast','Radio'],['Comics','Manga'],
    ['Ballet','Opera'],['Stand-Up Comedy','Improv'],['Escape Room','Haunted House'],
    ['Karaoke','Lip Sync'],['Talent Show','Beauty Pageant'],['Auction','Raffle'],
    ['Fireworks','Laser Show'],['Roller Coaster','Ferris Wheel'],['Puppet Show','Shadow Theater'],
    ['Documentary','News Report'],['Soap Opera','Drama Series'],
    ['Reality TV','Game Show'],['Talk Show','Late Night Show'],
    ['Sitcom','Sketch Comedy'],['Anime','Cartoon'],['Webcomic','Graphic Novel'],
    ['Audiobook','E-book'],['Newsletter','Blog'],['Vlog','YouTube Channel'],
    ['Livestream','Twitch Stream'],['TikTok','Instagram Reel'],
    ['Music Video','Short Film'],['Feature Film','Indie Film'],
    ['Blockbuster','Art House Film'],['Sequel','Reboot'],['Remake','Adaptation'],
    ['Musical','Operetta'],['Dance Performance','Choreography Show'],
    ['Street Performance','Busking'],['Mime','Clown'],
    ['Acrobat','Contortionist'],['Tightrope Walker','Trapeze Artist'],
    ['Magician','Illusionist'],['Hypnotist','Mind Reader'],
    ['Comedian','Satirist'],['Ventriloquist','Puppeteer'],
    ['Storyteller','Spoken Word'],['Poetry Slam','Open Mic'],
    ['Book Club','Literary Circle'],['Film Club','Cinephile Group'],
    ['Quiz Night','Trivia Game'],['Escape Room','Murder Mystery'],
    ['LARPing','Cosplay'],['Cosplay Contest','Fan Convention'],
    ['Comic Con','Anime Expo'],['Gaming Convention','eSports Tournament'],
    ['Board Game Café','Tabletop RPG'],['Dungeons and Dragons','Pathfinder'],
    ['Chess Tournament','Poker Night'],['Card Game','Dice Game'],
    ['Jigsaw Puzzle','Crossword'],['Sudoku','Word Search'],
    ['Scavenger Hunt','Treasure Hunt'],['Paintball','Escape Room'],
    ['Arcade Game','Pinball'],['Claw Machine','Photo Booth'],
    ['Carnival Game','Midway Game'],['Ring Toss','Balloon Darts'],
    ['Haunted House','Ghost Tour'],['Horror Maze','Scare Zone'],
    ['Comedy Festival','Film Festival'],['Jazz Festival','Blues Festival'],
    ['Electronic Music Festival','Classical Music Festival'],
    ['Opera Season','Symphony Season'],['Theater Season','Broadway Show'],
    ['West End Show','Off-Broadway'],['Fringe Festival','Street Festival'],
    ['Pride Parade','Mardi Gras'],['Carnival','Fête'],
    ['Fireworks Display','Light Show'],['Projection Mapping','Drone Show'],
    ['Hologram Concert','Virtual Concert'],['VR Experience','AR Game'],
    ['4D Movie','IMAX Film'],['Drive-In Movie','Outdoor Cinema'],
    ['Silent Disco','Dance Party'],['Rave','Club Night'],
    ['Fashion Show','Runway Show'],['Art Exhibition','Gallery Opening'],
    ['Sculpture Installation','Performance Art'],['Flash Mob','Pop-Up Event'],
    ['Speed Dating','Singles Mixer'],['Murder Mystery Dinner','Theme Dinner'],
    ['Cooking Class','Wine Tasting'],['Beer Tasting','Whiskey Tasting'],
    ['Paint and Sip','Pottery Class'],['Photography Walk','Architecture Tour'],
    ['Ghost Tour','Historical Tour'],['Food Tour','Pub Crawl'],
    ['Bar Hop','Club Tour'],['After-Party','VIP Event'],
    ['Red Carpet Event','Award Ceremony'],['Grammy Awards','Oscars'],
    ['Emmy Awards','Tony Awards'],['Golden Globes','BAFTA'],
    ['Cannes Film Festival','Sundance Festival'],['Venice Film Festival','Berlin Film Festival'],
    ['Coachella','Glastonbury'],['Burning Man','Electric Daisy Carnival'],
    ['Lollapalooza','Bonnaroo'],['Austin City Limits','South by Southwest'],
    ['Ultra Music Festival','Tomorrowland'],['Mysteryland','Defqon'],
    ['Soap Opera','Telenovela'],['Anime Convention','Gaming Expo'],
    ['Nintendo Direct','PlayStation Showcase'],['Xbox Reveal','Game Awards'],
    ['eSports Final','LAN Party'],['Speedrun Event','Charity Stream'],
    ['Let\'s Play','Walkthrough'],['Game Review','Game Trailer'],
  ],
  '🌍 Nature': [
    ['Volcano','Mountain'],['River','Stream'],['Desert','Savanna'],
    ['Forest','Jungle'],['Cave','Tunnel'],['Island','Peninsula'],
    ['Waterfall','Fountain'],['Storm','Hurricane'],['Snow','Hail'],
    ['Rainbow','Aurora'],['Earthquake','Landslide'],['Coral Reef','Seaweed'],
    ['Glacier','Iceberg'],['Geyser','Hot Spring'],['Canyon','Valley'],
    ['Tornado','Typhoon'],['Flood','Drought'],['Lightning','Thunder'],
    ['Fog','Mist'],['Dew','Frost'],['Blizzard','Snowstorm'],
    ['Avalanche','Rockslide'],['Mudslide','Debris Flow'],
    ['Wildfire','Brush Fire'],['Forest Fire','Grassland Fire'],
    ['Sandstorm','Dust Devil'],['Whirlpool','Maelstrom'],
    ['Tidal Wave','Tsunami'],['Rip Current','Undertow'],['Undertow','Riptide'],
    ['Sinkhole','Pothole'],['Quicksand','Bog'],['Swamp','Marshland'],
    ['Peat Bog','Mire'],['Salt Flat','Playa'],['Mud Flat','Tidal Flat'],
    ['Reef','Atoll'],['Shoal','Sandbar'],['Sandbank','Mud Bank'],
    ['Estuary','Delta'],['Floodplain','Alluvial Fan'],['Oxbow Lake','Billabong'],
    ['Fjord','Inlet'],['Sound','Strait'],['Passage','Narrows'],
    ['Cape','Headland'],['Promontory','Bluff'],['Escarpment','Cliff'],
    ['Gorge','Ravine'],['Chasm','Abyss'],['Pit','Crater'],
    ['Caldera','Maar'],['Lava Field','Ash Field'],['Pumice Field','Obsidian Flow'],
    ['Hot Spring','Mud Pot'],['Fumarole','Solfatara'],
    ['Mineral Spring','Sulfur Spring'],['Thermal Pool','Boiling Pool'],
    ['Oasis','Mirage'],['Dune','Barchan'],['Erg','Reg'],
    ['Badlands','Scrubland'],['Moorland','Heathland'],['Grassland','Prairie'],
    ['Steppe','Veld'],['Pampas','Llanos'],['Cerrado','Caatinga'],
    ['Taiga','Boreal Forest'],['Temperate Rainforest','Cloud Forest'],
    ['Mangrove','Kelp Forest'],['Seagrass Bed','Saltmarsh'],
    ['Meadow','Wildflower Field'],['Alpine Meadow','Subalpine Zone'],
    ['Tundra','Arctic Plain'],['Polar Desert','Ice Cap'],
    ['Pack Ice','Drift Ice'],['Fast Ice','Sea Ice'],
    ['Permafrost','Frozen Ground'],['Active Layer','Cryosphere'],
    ['Stalagmite','Stalactite'],['Cave Pearl','Cave Coral'],
    ['Lava Tube','Lava Cave'],['Ice Cave','Sea Cave'],
    ['Arch','Natural Bridge'],['Stack','Sea Pillar'],['Mushroom Rock','Hoodoo'],
    ['Butte','Mesa'],['Inselberg','Monadnock'],['Tor','Nunatak'],
    ['Fjord','Loch'],['Tarn','Cirque Lake'],['Oxbow','Kettle Lake'],
    ['Plunge Pool','Splash Pool'],['Flume','Chute'],['Rapid','Cascade'],
    ['Spring','Seep'],['Well','Artesian Well'],['Aquifer','Water Table'],
    ['Continental Shelf','Submarine Canyon'],['Abyssal Plain','Hadal Zone'],
    ['Hydrothermal Vent','Cold Seep'],['Black Smoker','White Smoker'],
    ['Seamount','Guyot'],['Atoll','Barrier Reef'],['Fringing Reef','Patch Reef'],
    ['Kelp Forest','Sargasso'],['Photic Zone','Aphotic Zone'],
    ['Mesopelagic Zone','Bathypelagic Zone'],['Benthic Zone','Pelagic Zone'],
    ['Littoral Zone','Intertidal Zone'],['Subtidal Zone','Neritic Zone'],
    ['Solar Eclipse','Lunar Eclipse'],['Meteor Shower','Comet'],
    ['Northern Lights','Southern Lights'],['Noctilucent Clouds','Lenticular Clouds'],
    ['Cumulonimbus','Nimbostratus'],['Cirrus','Altostratus'],
    ['Fogbow','Moonbow'],['Glory','Heiligenschein'],
    ['Ball Lightning','St. Elmo\'s Fire'],['Green Flash','Fata Morgana'],
  ],
  '💼 Jobs': [
    ['Doctor','Nurse'],['Teacher','Tutor'],['Chef','Baker'],
    ['Pilot','Flight Attendant'],['Lawyer','Judge'],['Firefighter','Lifeguard'],
    ['Architect','Interior Designer'],['Journalist','Editor'],['Photographer','Videographer'],
    ['Mechanic','Engineer'],['Barber','Stylist'],['Librarian','Archivist'],
    ['Scientist','Researcher'],['Astronaut','Cosmonaut'],['Magician','Illusionist'],
    ['Accountant','Auditor'],['Banker','Financial Advisor'],['Stockbroker','Trader'],
    ['Economist','Statistician'],['Actuary','Risk Analyst'],
    ['Software Engineer','Web Developer'],['Data Scientist','Machine Learning Engineer'],
    ['UX Designer','Graphic Designer'],['Product Manager','Project Manager'],
    ['Systems Administrator','Network Engineer'],['Cybersecurity Analyst','Ethical Hacker'],
    ['Database Administrator','Cloud Architect'],['DevOps Engineer','Site Reliability Engineer'],
    ['Technical Writer','Documentation Specialist'],
    ['Surgeon','Anesthesiologist'],['Radiologist','Pathologist'],
    ['Cardiologist','Neurologist'],['Dermatologist','Oncologist'],
    ['Pediatrician','Geriatrician'],['Psychiatrist','Psychologist'],
    ['Therapist','Counselor'],['Social Worker','Case Manager'],
    ['Pharmacist','Lab Technician'],['Paramedic','EMT'],
    ['Dentist','Orthodontist'],['Optometrist','Ophthalmologist'],
    ['Chiropractor','Physiotherapist'],['Occupational Therapist','Speech Therapist'],
    ['Dietitian','Nutritionist'],['Personal Trainer','Sports Coach'],
    ['Athletic Trainer','Physical Therapist'],['Massage Therapist','Acupuncturist'],
    ['Professor','Lecturer'],['Principal','Superintendent'],
    ['School Counselor','Academic Advisor'],['Curriculum Developer','Instructional Designer'],
    ['Librarian','Media Specialist'],['Museum Curator','Archivist'],
    ['Art Curator','Gallery Manager'],['Auction Specialist','Art Appraiser'],
    ['Archaeologist','Anthropologist'],['Historian','Genealogist'],
    ['Geographer','Cartographer'],['Geologist','Mineralogist'],
    ['Meteorologist','Climatologist'],['Oceanographer','Marine Biologist'],
    ['Zoologist','Ethologist'],['Botanist','Horticulturist'],
    ['Ecologist','Conservation Biologist'],['Wildlife Biologist','Field Researcher'],
    ['Astronomer','Astrophysicist'],['Cosmologist','Theoretical Physicist'],
    ['Nuclear Physicist','Particle Physicist'],['Chemist','Biochemist'],
    ['Organic Chemist','Inorganic Chemist'],['Materials Scientist','Polymer Scientist'],
    ['Civil Engineer','Structural Engineer'],['Electrical Engineer','Electronics Engineer'],
    ['Mechanical Engineer','Aerospace Engineer'],['Chemical Engineer','Process Engineer'],
    ['Environmental Engineer','Water Resources Engineer'],
    ['Urban Planner','City Planner'],['Transportation Engineer','Traffic Engineer'],
    ['Real Estate Agent','Property Manager'],['Building Inspector','Code Enforcement Officer'],
    ['Surveyor','Land Appraiser'],['Landscape Architect','Garden Designer'],
    ['Interior Decorator','Stager'],['Event Planner','Wedding Planner'],
    ['Travel Agent','Tour Guide'],['Concierge','Hotel Manager'],
    ['Sommelier','Mixologist'],['Barista','Tea Master'],
    ['Line Cook','Sous Chef'],['Pastry Chef','Bread Baker'],
    ['Food Critic','Restaurant Reviewer'],['Food Stylist','Food Photographer'],
    ['Fashion Designer','Costume Designer'],['Textile Designer','Pattern Maker'],
    ['Tailor','Seamstress'],['Cobbler','Leather Worker'],
    ['Jeweler','Watchmaker'],['Glassblower','Potter'],
    ['Sculptor','Ceramicist'],['Painter','Muralist'],
    ['Illustrator','Animator'],['Concept Artist','Storyboard Artist'],
    ['Comic Artist','Manga Artist'],['Calligrapher','Typographer'],
    ['Filmmaker','Cinematographer'],['Film Director','Film Producer'],
    ['Screenwriter','Script Editor'],['Casting Director','Talent Agent'],
    ['Actor','Voice Actor'],['Stuntperson','Stunt Coordinator'],
    ['Makeup Artist','Prosthetics Artist'],['Costume Designer','Wardrobe Stylist'],
    ['Set Designer','Production Designer'],['Lighting Designer','Sound Designer'],
    ['Musician','Composer'],['Conductor','Music Director'],
    ['Music Producer','Sound Engineer'],['DJ','VJ'],
    ['Singer','Rapper'],['Songwriter','Lyricist'],['Arranger','Orchestrator'],
    ['Dancer','Choreographer'],['Ballet Dancer','Contemporary Dancer'],
    ['Circus Performer','Acrobat'],['Comedian','Satirist'],
    ['Author','Ghostwriter'],['Blogger','Influencer'],['Podcaster','YouTuber'],
    ['Publicist','PR Manager'],['Marketing Manager','Brand Strategist'],
    ['Copywriter','Content Creator'],['SEO Specialist','Growth Hacker'],
    ['Politician','Diplomat'],['Ambassador','Attaché'],
    ['Military Officer','Intelligence Officer'],['Spy','Undercover Agent'],
    ['Police Officer','Detective'],['Sheriff','Marshal'],
    ['Customs Officer','Border Agent'],['Immigration Officer','Visa Officer'],
    ['Judge','Magistrate'],['Prosecutor','Defense Attorney'],['Paralegal','Legal Secretary'],
    ['Notary','Mediator'],['Arbitrator','Ombudsman'],
  ],
};

const AVATAR_COLORS = [
  '#6c63ff','#ff6b9d','#2ed573','#ffa502','#1e90ff',
  '#ff4757','#eccc68','#a29bfe','#fd79a8','#00cec9','#e17055',
];
const CIVILIAN='civilian', UNDERCOVER='undercover', MR_WHITE='mrwhite';

const CAT_EMOJIS = {
  '🍕 Food':          {emojis:['🍕','🍔','🌮','🍜','🍰','🥑','🍩','☕','🍷','🌯'], color:'rgba(255,140,0,.09)'},
  '🐾 Animals':       {emojis:['🐶','🦁','🦋','🐬','🦅','🐘','🦊','🐧','🐸','🦀'], color:'rgba(76,175,80,.09)'},
  '🏖️ Places':        {emojis:['🏖️','🌴','🗺️','⛺','🏔️','🌊','🗼','🌃','🌅','🏛️'], color:'rgba(33,150,243,.09)'},
  '🎸 Objects':       {emojis:['🎸','🎹','📷','⌚','🔑','💡','🎨','📱','🔭','🎻'], color:'rgba(156,39,176,.09)'},
  '⚽ Sports':        {emojis:['⚽','🏀','🎾','🥊','🎿','🏆','🎯','🏋️','🚴','🥅'], color:'rgba(255,87,34,.09)'},
  '🎬 Entertainment': {emojis:['🎬','🎭','🎪','🎵','🎮','🎲','🎤','🌟','🎡','🎠'], color:'rgba(233,30,99,.09)'},
  '🌍 Nature':        {emojis:['🌍','🌋','🌊','❄️','🌿','🌸','⚡','🌈','🍃','🌙'], color:'rgba(0,188,212,.09)'},
  '💼 Jobs':          {emojis:['💼','🔬','🎓','🔧','👨‍🍳','🚒','⚖️','🎭','🚀','⚕️'], color:'rgba(96,125,139,.09)'},
};

// ── State ────────────────────────────────────────────────────────────────────
let S = {};
function resetState() {
  S = {
    screen: 'welcome',
    players: [],
    numUndercover: 1,
    mrWhite: false,
    // round
    category: null,
    civilianWord: '',
    undercoverWord: '',
    // peek
    peekIndex: 0,
    _peekRevealed: false,
    // hints (no typing — just show order, say out loud)
    hintOrder: [],
    hintStep: 0,         // -1 = showing order list; 0+ = stepping through
    // vote (collective screen)
    voteTally: {},       // playerIndex → votes received
    totalVotes: 0,
    // elimination
    eliminated: null,
    // guess (4 options)
    guessOptions: [],
    guessChosen: null,
    guessResult: null,
    // scoring
    _winner: null,
    _mvp: null,
    _bonusGuess: false,
    _bonusGuesserIdx: null,
  };
}
resetState();

// ── Persistence ──────────────────────────────────────────────────────────────
const STORAGE_KEY = 'uc_players';
function savePlayers() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S.players.map(p=>({name:p.name,score:p.score})))) } catch(e){}
}
function loadSavedPlayers() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)||'null'); } catch(e){ return null; }
}
function clearSavedPlayers() {
  try { localStorage.removeItem(STORAGE_KEY); } catch(e){}
}

// ── Helpers ──────────────────────────────────────────────────────────────────
const app = document.getElementById('app');
function pick(arr)   { return arr[Math.floor(Math.random()*arr.length)]; }
function shuffle(arr){ return [...arr].sort(()=>Math.random()-.5); }
function ac(i)       { return AVATAR_COLORS[i%AVATAR_COLORS.length]; }
function ini(name)   { return name.trim().split(/\s+/).map(w=>w[0]).join('').toUpperCase().slice(0,2); }
function esc(s)      { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function aliveOf(role){ return S.players.filter(p=>p.alive&&p.role===role).length; }
function mkAv(i,sz=36) {
  return `<div style="width:${sz}px;height:${sz}px;background:${ac(i)};color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:${sz<=32?.78:.85}rem;flex-shrink:0">${esc(ini(S.players[i].name))}</div>`;
}

// ── Animated background ──────────────────────────────────────────────────────
function renderBg() {
  const info = CAT_EMOJIS[S.category] || {emojis:['⭐'], color:'rgba(108,99,255,.08)'};
  const bgDiv = document.createElement('div');
  bgDiv.className = 'game-bg';
  bgDiv.style.background = `radial-gradient(ellipse at 50% 70%, ${info.color} 0%, transparent 65%)`;
  for (let i = 0; i < 15; i++) {
    const span = document.createElement('span');
    span.className = 'float-emoji';
    span.textContent = info.emojis[i % info.emojis.length];
    span.style.left = `${5 + Math.random() * 90}%`;
    span.style.fontSize = `${1.0 + Math.random() * 1.4}rem`;
    span.style.animationDuration = `${5 + Math.random() * 7}s`;
    span.style.animationDelay = `${-Math.random() * 10}s`;
    bgDiv.appendChild(span);
  }
  app.appendChild(bgDiv);
  const catLab = document.createElement('div');
  catLab.className = 'cat-label-top';
  catLab.textContent = S.category;
  app.appendChild(catLab);
}

// ── Render ───────────────────────────────────────────────────────────────────
function render() {
  app.innerHTML = '';
  if (S.category) renderBg();
  ({
    welcome:    rWelcome,
    rules:      rRules,
    setup:      rSetup,
    category:   rCategory,
    peek:       rPeek,
    hint:       rHint,
    vote:       rVote,
    eliminate:  rEliminate,
    guess:      rGuess,
    gameover:   rGameOver,
  }[S.screen]||rWelcome)();
}

// ── Welcome ──────────────────────────────────────────────────────────────────
function rWelcome() {
  const saved = loadSavedPlayers();
  const savedBtn = saved && saved.length >= 3
    ? `<button class="btn btn-success" id="cont">▶ Continue (${saved.map(p=>p.name).join(', ')})</button>`
    : '';
  set(`
    <div class="logo">
      <div class="logo-icon uc">🕵️</div>
      <h1 class="uc">Undercover</h1>
      <p>Who's hiding among you?</p>
    </div>
    <div class="card">
      <div class="btn-group">
        ${savedBtn}
        <button class="btn ${savedBtn?'btn-secondary':'btn-primary'}" id="play">New Game</button>
        <button class="btn btn-ghost" id="rules">How to Play</button>
      </div>
      <div style="text-align:center;margin-top:16px">
        <a href="index.html" class="back-link">← All Games</a>
      </div>
    </div>`);
  if(savedBtn) q('#cont').onclick = () => {
    S.players = saved.map(p=>({name:p.name,score:p.score||0,alive:true,role:null}));
    go('category');
  };
  q('#play').onclick  = () => { clearSavedPlayers(); go('setup'); };
  q('#rules').onclick = () => go('rules');
}

// ── Rules ────────────────────────────────────────────────────────────────────
function rRules() {
  set(`<div class="card">
    <h2>How to Play</h2>
    <p class="subtitle">3 roles, 1 secret word pair — figure out who's lying.</p>
    <ul class="rules-list">
      <li><span class="rule-num">1</span><strong>Civilian 👤</strong> — knows the secret word.</li>
      <li><span class="rule-num">2</span><strong>Undercover 🕵️</strong> — gets a <em>similar but different</em> word. Must blend in.</li>
      <li><span class="rule-num">3</span><strong>Mr. White ❓</strong> — gets NO word. Bluffs entirely from others' hints.</li>
      <li><span class="rule-num">4</span>Players take turns giving a <strong>hint out loud</strong> — one word related to their secret word.</li>
      <li><span class="rule-num">5</span>Everyone <strong>votes to eliminate</strong> the most suspicious player.</li>
      <li><span class="rule-num">6</span>Eliminated Undercover/Mr. White players get one last chance to <strong>guess the civilian word</strong> from 4 options.</li>
      <li><span class="rule-num">7</span>🏆 Scoring: Undercover not found <strong>+5</strong> (+ bonus guess for +2 more = 7 max!). Civilians win <strong>+2 each</strong>. Mr. White guesses correctly <strong>+4</strong>.</li>
    </ul>
    <button class="btn btn-primary" id="back">Got It!</button>
  </div>`);
  q('#back').onclick = () => go('welcome');
}

// ── Setup ────────────────────────────────────────────────────────────────────
function rSetup() {
  const wrap = document.createElement('div'); wrap.className='screen'; app.appendChild(wrap);
  const card = document.createElement('div'); card.className='card'; wrap.appendChild(card);

  function draw() {
    card.innerHTML = `
      <h2>Players & Roles</h2>
      <p class="subtitle">Add 3–10 players and configure roles.</p>
      <div class="player-list" id="pl"></div>
      <div class="input-group">
        <input type="text" id="ni" placeholder="Enter player name" maxlength="20"/>
        <button class="btn btn-primary btn-sm" id="add">Add</button>
      </div>
      <hr class="divider"/>
      <div class="section-label">Roles</div>
      <div class="role-config">
        <div class="role-row">
          <span class="role-badge undercover-badge">🕵️ Undercover</span>
          <div class="stepper">
            <button class="btn btn-secondary btn-sm" id="um">−</button>
            <span>${S.numUndercover}</span>
            <button class="btn btn-secondary btn-sm" id="up">+</button>
          </div>
        </div>
        <div class="role-row">
          <span class="role-badge mrwhite-badge">❓ Mr. White</span>
          <button class="btn ${S.mrWhite?'btn-primary':'btn-secondary'} btn-sm" id="mw">${S.mrWhite?'ON':'OFF'}</button>
        </div>
      </div>
      <hr class="divider"/>
      <button class="btn btn-success" id="start">Start Game →</button>
      <p id="err" style="color:var(--danger);font-size:.85rem;text-align:center;margin-top:8px;min-height:18px"></p>`;
    drawList();
    updateBtn();
    card.querySelector('#add').onclick = addP;
    card.querySelector('#ni').addEventListener('keydown',e=>{ if(e.key==='Enter') addP(); });
    card.querySelector('#um').onclick = ()=>{ if(S.numUndercover>1){S.numUndercover--;draw();} };
    card.querySelector('#up').onclick = ()=>{ if(S.numUndercover<3){S.numUndercover++;draw();} };
    card.querySelector('#mw').onclick = ()=>{ S.mrWhite=!S.mrWhite;draw(); };
    card.querySelector('#start').onclick = tryStart;
    setTimeout(()=>card.querySelector('#ni')?.focus(),50);
  }

  function drawList() {
    const list = card.querySelector('#pl'); list.innerHTML='';
    S.players.forEach((p,i)=>{
      const item=document.createElement('div'); item.className='player-item';
      item.innerHTML=`${mkAv(i)}<span class="player-name">${esc(p.name)}</span>`;
      const rm=document.createElement('button'); rm.className='remove-btn'; rm.innerHTML='&times;';
      rm.onclick=()=>{ S.players.splice(i,1); draw(); };
      item.appendChild(rm); list.appendChild(item);
    });
  }

  function addP() {
    const inp=card.querySelector('#ni'), val=inp.value.trim();
    if(!val||S.players.length>=10) return;
    if(S.players.some(p=>p.name.toLowerCase()===val.toLowerCase())){
      inp.style.borderColor='var(--danger)'; setTimeout(()=>{inp.style.borderColor='';},1000); return;
    }
    S.players.push({name:val,role:null,alive:true,score:0});
    inp.value=''; inp.focus(); draw();
  }

  function validate() {
    if(S.players.length<3) return 'Need at least 3 players.';
    const extra=S.numUndercover+(S.mrWhite?1:0);
    if(extra>=S.players.length-1) return 'Too many special roles for this player count.';
    return '';
  }

  function updateBtn() {
    const btn=card.querySelector('#start'); if(!btn) return;
    const ok=validate()==='';
    btn.disabled=!ok; btn.style.opacity=ok?'1':'0.5'; btn.style.cursor=ok?'pointer':'not-allowed';
  }

  function tryStart() {
    const err=validate();
    if(err){ card.querySelector('#err').textContent=err; return; }
    S.players.forEach(p=>{ p.score=0; p.alive=true; });
    savePlayers();
    go('category');
  }

  draw();
}

// ── Category ─────────────────────────────────────────────────────────────────
function rCategory() {
  const cats=Object.keys(WORD_BANK);
  set(`<div class="card">
    <h2>Choose a Category</h2>
    <p class="subtitle">Pick the category for this round.</p>
    <div class="category-grid" id="cg"></div>
    <button class="btn btn-secondary" id="rnd" style="margin-top:8px">🎲 Random</button>
  </div>`);
  const grid=q('#cg');
  cats.forEach(cat=>{
    const b=document.createElement('button'); b.className='cat-btn'; b.textContent=cat;
    b.onclick=()=>startRound(cat);
    grid.appendChild(b);
  });
  q('#rnd').onclick=()=>startRound(pick(cats));
}

// ── Start round ───────────────────────────────────────────────────────────────
function startRound(cat) {
  S.category=cat;
  const pair=pick(WORD_BANK[cat]);
  S.civilianWord=pair[0]; S.undercoverWord=pair[1];

  const idxs=shuffle(S.players.map((_,i)=>i));
  S.players.forEach(p=>{ p.role=CIVILIAN; p.alive=true; });
  for(let i=0;i<S.numUndercover;i++) S.players[idxs[i]].role=UNDERCOVER;
  if(S.mrWhite) S.players[idxs[S.numUndercover]].role=MR_WHITE;

  S.peekIndex=0; S._peekRevealed=false;
  S.hintOrder=shuffle(S.players.map((_,i)=>i));
  S.hintStep=0;
  S.voteTally={}; S.totalVotes=0;
  S.eliminated=null; S.guessOptions=[]; S.guessChosen=null; S.guessResult=null;
  go('peek');
}

// ── Peek ──────────────────────────────────────────────────────────────────────
function rPeek() {
  const idx=S.peekIndex, p=S.players[idx], total=S.players.length;

  if(!S._peekRevealed) {
    set(`<div class="card peek-card">
      <div class="section-label">Player ${idx+1} of ${total}</div>
      <div class="player-name-large">${esc(p.name)}</div>
      <p class="pass-instruction">Pass the phone to <strong>${esc(p.name)}</strong>, then tap below.</p>
      <button class="reveal-btn" id="rev">👀 Reveal My Role</button>
    </div>`);
    q('#rev').onclick=()=>{ S._peekRevealed=true; render(); };
    return;
  }

  let body;
  if(p.role===CIVILIAN){
    body=`<p class="role-hint">Your word is:</p><div class="role-word">${esc(S.civilianWord)}</div>`;
  } else if(p.role===UNDERCOVER){
    body=`<p class="role-hint">Your word is:</p><div class="role-word">${esc(S.undercoverWord)}</div>`;
  } else {
    body=`<p class="role-hint" style="font-size:1rem">You have <strong>no word</strong>.<br>Listen carefully and bluff!</p>`;
  }

  set(`<div class="card peek-card">
    <div class="role-reveal">
      ${body}
      <button class="btn btn-primary" style="margin-top:20px" id="gi">Got it — I won't show anyone!</button>
    </div>
  </div>`);
  q('#gi').onclick=()=>{
    S._peekRevealed=false; S.peekIndex++;
    if(S.peekIndex>=total){
      S.voteTally={};
      S.players.forEach((_,i)=>{ if(S.players[i].alive) S.voteTally[i]=0; });
      S.totalVotes=0;
      go('vote');
    } else render();
  };
}

// ── Hint Phase — step through players one by one (no typing) ─────────────────
function rHint() {
  // All hints done → go to vote
  if(S.hintStep>=S.hintOrder.length){
    // Reset vote state
    S.voteTally={};
    S.players.forEach((_,i)=>{ if(S.players[i].alive) S.voteTally[i]=0; });
    S.totalVotes=0;
    go('vote');
    return;
  }

  // Show current player's turn
  const pi=S.hintOrder[S.hintStep], p=S.players[pi];
  const step=S.hintStep, total=S.hintOrder.length;
  const pct=step/total*100;

  set(`<div class="card" style="text-align:center">
    <div class="round-badge">Hint ${step+1} / ${total}</div>
    <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
    <div style="margin:28px 0 20px">
      ${mkAv(pi,72)}
    </div>
    <div class="hint-player-name">${esc(p.name)}</div>
    <p class="hint-prompt" style="margin-top:8px">Say your one-word hint <strong>out loud</strong>!</p>
    <button class="btn btn-primary" style="margin-top:28px" id="nxt">
      ${step+1<total?'Next Player →':'Start Voting →'}
    </button>
  </div>`);
  q('#nxt').onclick=()=>{ S.hintStep++; render(); };
}

// ── Vote Phase — collective tap screen ────────────────────────────────────────
function rVote() {
  const alive=S.players.map((p,i)=>({...p,i})).filter(p=>p.alive);
  const numVoters=alive.length;
  const cast=S.totalVotes;
  const remaining=numVoters-cast;
  const done=remaining===0;

  const cards=alive.map(p=>{
    const speakPos = S.hintOrder.indexOf(p.i) + 1;
    return `<div class="vote-player-card" id="vpc-${p.i}" data-idx="${p.i}" ${done?'style="cursor:default"':''}>
      <div class="speak-order-badge">${speakPos}</div>
      ${mkAv(p.i,48)}
      <div class="vpc-name">${esc(p.name)}</div>
      <div class="vpc-count" id="vc-${p.i}">${S.voteTally[p.i]||0}</div>
    </div>`;
  }).join('');

  const subtitle = done
    ? 'All votes cast! Tap "Confirm" to reveal who\'s out.'
    : cast === 0
      ? 'Speak hints in numbered order, then tap to vote.'
      : `<strong>${remaining}</strong> vote${remaining!==1?'s':''} remaining — tap a player.`;

  set(`<div class="card">
    <h2>Vote to Eliminate</h2>
    <p class="subtitle">${subtitle}</p>
    <div class="vote-player-grid">${cards}</div>
    ${done
      ? `<button class="btn btn-danger" id="confirm" style="margin-top:16px">Reveal Who's Eliminated →</button>`
      : `<button class="btn btn-ghost" id="undo" style="margin-top:12px" ${cast===0?'disabled style="opacity:.5"':''}>↩ Undo Last Vote</button>`}
  </div>`);

  if(!done){
    app.querySelectorAll('.vote-player-card').forEach(card=>{
      card.onclick=()=>{
        const idx=Number(card.dataset.idx);
        S.voteTally[idx]=(S.voteTally[idx]||0)+1;
        S.totalVotes++;
        render();
      };
    });
    const undoBtn=q('#undo');
    if(undoBtn) undoBtn.onclick=()=>{
      if(S.totalVotes===0) return;
      // Find last voted player (highest tally that was incremented last — approximate by just removing from most voted)
      const entries=Object.entries(S.voteTally).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);
      if(!entries.length) return;
      // Simple undo: decrement the player with most votes
      const targetIdx=Number(entries[0][0]);
      S.voteTally[targetIdx]--;
      S.totalVotes--;
      render();
    };
  } else {
    q('#confirm').onclick=()=>{
      // Find who's eliminated
      const maxV=Math.max(...Object.values(S.voteTally));
      const tied=Object.keys(S.voteTally).filter(k=>S.voteTally[k]===maxV).map(Number);
      S.eliminated=tied.length===1?tied[0]:pick(tied);
      go('eliminate');
    };
  }
}

// ── Eliminate ─────────────────────────────────────────────────────────────────
function rEliminate() {
  const ei=S.eliminated, ep=S.players[ei];
  const isSpecial=ep.role===UNDERCOVER||ep.role===MR_WHITE;
  const alive=S.players.map((p,i)=>({...p,i})).filter(p=>p.alive);
  const maxV=Math.max(...Object.values(S.voteTally),1);

  const rows=alive.map(p=>`
    <div class="vote-result-row ${p.i===ei?'out-player':''}">
      ${mkAv(p.i)}
      <span style="min-width:70px;font-weight:600;font-size:.88rem">${esc(p.name)}</span>
      <div class="vote-bar-wrap"><div class="vote-bar-fill" style="width:${((S.voteTally[p.i]||0)/maxV*100)}%"></div></div>
      <span class="vote-count">${S.voteTally[p.i]||0}</span>
    </div>`).join('');

  const roleLabel = ep.role===CIVILIAN ? '👤 Civilian' : ep.role===UNDERCOVER ? '🕵️ Undercover' : '❓ Mr. White';
  const roleColor = ep.role===CIVILIAN ? 'var(--success)' : 'var(--danger)';

  set(`<div class="card">
    <h2>Vote Results</h2>
    <div class="vote-result-list">${rows}</div>
    <div class="info-box eliminated-info">
      <strong>${esc(ep.name)}</strong> is eliminated —
      <span style="color:${roleColor};font-weight:700">${roleLabel}</span>
    </div>
    <button class="btn btn-primary" id="cont">${isSpecial ? 'Last Chance to Guess →' : 'Continue →'}</button>
  </div>`);

  q('#cont').onclick=()=>{
    if(isSpecial){ go('guess'); }
    else{ afterElim(); }
  };
}

// ── Guess — 4 options ─────────────────────────────────────────────────────────
function rGuess() {
  if(!S.guessOptions.length){
    const correct=S.civilianWord;
    const pool=WORD_BANK[S.category].map(p=>p[0]).filter(w=>w!==correct);
    S.guessOptions=shuffle([correct,...shuffle(pool).slice(0,3)]);
  }
  const isBonusGuess=S._bonusGuess;
  const guesserIdx=isBonusGuess?S._bonusGuesserIdx:S.eliminated;
  const ep=S.players[guesserIdx];
  const done=S.guessChosen!==null;

  const opts=S.guessOptions.map((w,i)=>{
    let cls='';
    if(done){
      if(i===S.guessChosen) cls=S.guessResult==='correct'?'correct':'wrong';
      else if(w===S.civilianWord) cls='correct';
    }
    return `<button class="guess-option ${cls}" data-idx="${i}" ${done?'disabled':''}>${esc(w)}</button>`;
  }).join('');

  const badge=isBonusGuess?'🎁 Bonus Round':'Last Chance';
  const prompt=isBonusGuess
    ?'What was the Civilians\' word? Guess correctly for +2 bonus!'
    :'What do you think the Civilians\' word was?';

  set(`<div class="card">
    <div class="round-badge">${badge}</div>
    <div class="hint-player-name">${esc(ep.name)}</div>
    <p class="hint-prompt">${prompt}</p>
    <div class="guess-grid">${opts}</div>
    ${done?`
      <div class="info-box ${S.guessResult==='correct'?'info-success':'info-danger'}" style="margin-top:16px">
        ${S.guessResult==='correct'
          ?`✅ Correct! +2 bonus points!`
          :`❌ Wrong! The word was <strong>${esc(S.civilianWord)}</strong>.`}
      </div>
      <button class="btn btn-primary" id="ag" style="margin-top:12px">Continue</button>`:''}
  </div>`);

  if(!done){
    app.querySelectorAll('.guess-option').forEach(btn=>{
      btn.onclick=()=>{
        S.guessChosen=Number(btn.dataset.idx);
        S.guessResult=S.guessOptions[S.guessChosen]===S.civilianWord?'correct':'wrong';
        render();
      };
    });
  } else {
    q('#ag').onclick=isBonusGuess?afterBonusGuess:afterElim;
  }
}

// ── After elimination — check win, continue ───────────────────────────────────
function afterElim() {
  const ei=S.eliminated, ep=S.players[ei];
  ep.alive=false;

  // Mr. White wins by guessing correctly when eliminated
  if(ep.role===MR_WHITE&&S.guessResult==='correct'){ ep.score+=4; endGame('mrwhite',ep); return; }

  // Undercover gets +2 bonus for guessing correctly when eliminated
  if(ep.role===UNDERCOVER&&S.guessResult==='correct') ep.score+=2;

  const civAlive=aliveOf(CIVILIAN), badAlive=aliveOf(UNDERCOVER)+aliveOf(MR_WHITE);

  if(badAlive===0){
    // Civilians win: +2 each
    S.players.filter(p=>p.role===CIVILIAN).forEach(p=>{ p.score+=2; });
    endGame('civilians',null); return;
  }
  if(badAlive>=civAlive){
    // Undercover wins: +5 each surviving, then bonus guess for +2 more
    S.players.filter(p=>p.alive&&(p.role===UNDERCOVER||p.role===MR_WHITE)).forEach(p=>{ p.score+=5; });
    const bonusGuesser=S.players.findIndex(p=>p.alive&&(p.role===UNDERCOVER||p.role===MR_WHITE));
    S._bonusGuess=true; S._bonusGuesserIdx=bonusGuesser;
    S.guessOptions=[]; S.guessChosen=null; S.guessResult=null;
    go('guess'); return;
  }

  // Game continues
  S.hintOrder=shuffle(S.players.map((_,i)=>i).filter(i=>S.players[i].alive));
  S.hintStep=0;
  S.voteTally={};
  S.players.forEach((_,i)=>{ if(S.players[i].alive) S.voteTally[i]=0; });
  S.totalVotes=0;
  S.eliminated=null; S.guessOptions=[]; S.guessChosen=null; S.guessResult=null;
  go('vote');
}

function afterBonusGuess() {
  if(S.guessResult==='correct'){
    S.players.filter(p=>p.alive&&(p.role===UNDERCOVER||p.role===MR_WHITE)).forEach(p=>{ p.score+=2; });
  }
  S._bonusGuess=false; S._bonusGuesserIdx=null;
  endGame('undercover',null);
}

function endGame(winner,mvp){ S._winner=winner; S._mvp=mvp; go('gameover'); }

// ── Game Over ─────────────────────────────────────────────────────────────────
function rGameOver() {
  const w=S._winner, mvp=S._mvp;
  const icon=w==='civilians'?'🎉':w==='undercover'?'🕵️':'❓';
  const title=w==='civilians'?'Civilians Win!':w==='undercover'?'Undercover Wins!':'Mr. White Wins!';
  const sub=w==='civilians'?'All imposters eliminated.':w==='undercover'?'The imposters outnumbered the civilians.':`${esc(mvp.name)} correctly guessed the word!`;

  const sorted=[...S.players].sort((a,b)=>b.score-a.score);
  const rows=sorted.map((p,rank)=>{
    const oi=S.players.indexOf(p);
    const medal=['🏆','🥈','🥉'][rank]||(rank+1+'.');
    const pill=p.role===CIVILIAN?'civilian':p.role===UNDERCOVER?'undercover':'mrwhite';
    const pillLabel=p.role===CIVILIAN?'👤':p.role===UNDERCOVER?'🕵️':'❓';
    return `<div class="score-row">
      <span style="font-size:1.1rem">${medal}</span>
      ${mkAv(oi)}
      <span style="flex:1;font-weight:600">${esc(p.name)}</span>
      <span class="role-pill ${pill}">${pillLabel}</span>
      <span class="score-num">${p.score}</span>
    </div>`;
  }).join('');

  set(`<div class="card">
    <div class="result-header">
      <span class="result-icon">${icon}</span>
      <div class="result-title">${title}</div>
      <div class="result-subtitle">${sub}</div>
    </div>
    <div class="word-box">
      <div class="label">The Words Were</div>
      <div style="display:flex;justify-content:center;gap:24px;margin-top:8px">
        <div class="secret-word" style="font-size:1.3rem">${esc(S.civilianWord)}</div>
        <div style="color:var(--text-muted);font-size:1.5rem;align-self:center">vs</div>
        <div class="secret-word" style="font-size:1.3rem;background:linear-gradient(135deg,var(--danger),#ff9f43);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">${esc(S.undercoverWord)}</div>
      </div>
    </div>
    <div class="section-label" style="margin-top:16px">Scores</div>
    <div class="scoreboard">${rows}</div>
    <div class="btn-group">
      <button class="btn btn-primary" id="again">▶ Play Again</button>
      <button class="btn btn-secondary" id="newgame">New Game (Reset All)</button>
    </div>
  </div>`);

  q('#again').onclick=()=>{
    S.players.forEach(p=>{ p.alive=true; });
    S._winner=null; S._mvp=null;
    savePlayers();
    go('category');
  };
  q('#newgame').onclick=()=>{ clearSavedPlayers(); resetState(); render(); };
}

// ── Micro-helpers ─────────────────────────────────────────────────────────────
function set(html) {
  const s=document.createElement('div'); s.className='screen';
  if(S.category) s.style.paddingTop='54px';
  s.innerHTML=html; app.appendChild(s);
}
function q(sel){ return app.querySelector(sel); }
function go(screen){ S.screen=screen; render(); }

render();
