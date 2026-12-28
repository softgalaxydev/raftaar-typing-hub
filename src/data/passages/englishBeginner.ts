import { PassageLevel } from "@/lib/types";

/**
 * Level 1 Drill Pattern:
 * ~2 lines of "asdf ;lkj" followed by ~2 lines of "fdsa jkl;"
 * Auto-loops seamlessly in the typing arena for any duration (1m to 60m).
 */
const LEVEL_1_HOME_ROW_PASSAGE = [
  ...Array.from({ length: 18 }, () => "asdf ;lkj"),
  ...Array.from({ length: 18 }, () => "fdsa jkl;"),
].join(" ");

/**
 * Level 2 Drill Pattern:
 * Home row with g/h and apostrophe/semicolon reach ("asdfgf ';lkjhj")
 */
const LEVEL_2_HOME_ROW_FULL_PASSAGE = Array.from(
  { length: 18 },
  () => "asdfgf ';lkjhj"
).join(" ");

/**
 * Level 3 Drill Pattern:
 * Home row real words (repeat starts on a new line with Enter)
 */
const LEVEL_3_HOME_ROW_WORDS_PASSAGE =
  "all fall hall ash ask ads add sad hag jag fag has had sag gas lag gag dad dag fad alas flag slag shag glad shad dash lads gash fads half lash lakh hash flash slash flask skald salad salsa glass;'";

/**
 * Level 4 Drill Pattern:
 * Top row practice ("qwert poiuy")
 */
const LEVEL_4_TOP_ROW_PASSAGE = Array.from(
  { length: 18 },
  () => "qwert poiuy"
).join(" ");

/**
 * Level 5 Drill Pattern:
 * Top row + home row real words (repeat starts on a new line with Enter)
 */
const LEVEL_5_TOP_ROW_WORDS_PASSAGE =
  "we he up re at aw so to it do go hi or two too day you our yet let jet set pet wet get ate pit tip sip hip wit fit sit lit hit rid did kit tie lie shy fry try dry put pot pod top pie dye dew due few hue out oak toe foe jar far jaw four sour tour poor door hour loud quad tide hide side ride lite kite twig fast last past list gist fist trip drip ship pray prey tray fray quit soup loop weep weak reel real keep euro poet pity sore tore lore wore roar your pour pure port fort sort dart cart hart wart tart part ripe pipe hype wipe seed peep rite rope hope toad soak tire dire sire fire hire wire rare fare fair here true eight jelly tower power right quite quiet quote write poetry typist people pupils powder louder sought fought guards twister figures quality";

/**
 * Level 6 Drill Pattern:
 * Bottom row practice ("zxcvb /.,mn")
 */
const LEVEL_6_BOTTOM_ROW_PASSAGE = Array.from(
  { length: 18 },
  () => "zxcvb /.,mn"
).join(" ");

/**
 * Level 7 Drill Pattern:
 * 6 lowercase A–Z pangram sentences — Enter required after every sentence.
 */
const LEVEL_7_PANGRAM_SENTENCES_PASSAGE = [
  "the five boxing wizards jump quickly.",
  "pack my box with five dozen liquor jugs.",
  "we promptly judged antique ivory buckles for the next prize.",
  "two driven jocks help fax my big quiz.",
  "sphinx of black quartz, judge my vow.",
  "a wizard's job is to vex chumps quickly in fog.",
].join("\n");

/**
 * Level 8 Drill Pattern:
 * Home, Upper & Lower row real words (includes quick, queen, equal, quiz — full a–z)
 * Repeat starts on a new line with Enter.
 */
const LEVEL_8_MIXED_WORDS_PASSAGE =
  "taste small haste school college den pen ten hen make made fade shade trade quick woman shine might fixed tricked kinder finder grinder binder hinder under thunder early enjoy grand trend drink friend trench french queen find found sound sought fought taught hover drover driver sink mink tint wind tiger zebra leopard jaguar rabbit snake glass class grass house home hotel motel equal input output floor flock jumped triumph fresh zoo zero zoom quiz prize lazy crazy fuzzy dizzy wizard box fox mix fix wax tax fax lax max ox opposite knowledge sparrow narrow delight flight vast must just first";

/**
 * Level 9 Drill Pattern:
 * Number row practice ("12345 09876")
 */
const LEVEL_9_NUMBER_PASSAGE = Array.from(
  { length: 18 },
  () => "12345 09876"
).join(" ");

/**
 * Level 10 Drill Pattern:
 * Lowercase + uppercase alphabet pairs (fixed il->iI and IL->lL lookalikes)
 */
const LEVEL_10_SHIFT_ALPHABET_PASSAGE =
  "aA bB cC dD eE fF gG hH iI jJ kK lL mM nN oO pP qQ rR sS tT uU vV wW xX yY zZ";

/**
 * Level 11 Drill Pattern:
 * Common punctuation & shifted symbol keys
 */
const LEVEL_11_SYMBOLS_PASSAGE = Array.from(
  { length: 10 },
  () => "; ' / . , : \" ? > <"
).join(" ");

/**
 * Level 12 Drill Pattern:
 * Proper nouns covering all 26 capital letters (A–Z)
 */
const LEVEL_12_CAPITAL_WORDS_PASSAGE =
  "January February March April May June July August September October November December Monday Tuesday Wednesday Thursday Friday Saturday Sunday Holiday Work Bat Cat Dice Eastern Gujarat Himachal India Jharkhand Kolkata London Mauritius Night Oslo Parrot Quest Rover Switzerland Trinity Ujjain Varanasi Washington Xerox Yamuna Zoom";

/**
 * Level 13 Story:
 * A Good Day at Home (ultra-easy short sentences, no quotes)
 */
const LEVEL_13_STORY_PASSAGE =
  "The sun is up. It is a new day. The sky is blue and bright. A cool wind blows in the park. Small birds sit on the green tree. They sing a soft song. The morning feels calm and nice. Tom is a small boy. He wakes up at six. He gets out of his bed. He folds his mat well. Then he goes to wash his face. He uses cool water and soap. He cleans his teeth and combs his hair. His mom is in the kitchen. She makes hot tea and warm milk. She puts a soft bun on a plate. Tom sits on his chair to eat. He says good morning to his mom. He says good morning to his dad too. They all smile at each other. Today is a fun day. It is a day off from school. Tom puts on his red cap and blue shirt. He gets his brown bag and puts in a small ball. He also puts in one clean cup and a small box of food. His dad says it is time to go. They want to go to the big park. His mom packs a big bag with fruit. She puts red apples and yellow bananas inside. She also packs a jug of cool water. Tom has a white cat named Lulu. Lulu likes to play with yarn. She runs to the door and sits near the shoes. Tom pats her soft head. He puts a bit of milk in her dish. Lulu drinks it all fast and goes to nap on the rug. They walk out of the home. The road is clean and flat. Big green trees give cool shade. A small brown cow eats grass on the side. Tom waves his hand at the cow. His dad smiles and holds his hand. Soon they reach the park gate. The park is very big and green. The grass is soft under their feet. Many kids run and play on the grass. Some kids fly a red kite in the sky. The kite goes up and down in the wind. Tom sees a big blue pond. Five small ducks swim in the pond. They go quack and splash water up. Two tiny fish jump near the edge. Tom sits on a low stone and watches them swim. He is glad to see the ducks. His dad takes out the red ball. They stand on the flat grass and play. Dad throws the ball to Tom. Tom runs fast and catches it well. Then Tom rolls the ball back to Dad. They laugh and play for a long time. After the game, Tom feels hot. His mom calls him to the tree shade. She spreads a clean mat on the grass. They all sit down to rest. Mom gives Tom a sweet red apple. Dad drinks a cup of cool water. They eat and talk happily. A small girl drops her toy car near the mat. She looks sad and starts to cry. Tom sees her toy on the path. He picks it up fast and runs to her. He hands the toy car back to the girl. She stops crying and gives a big smile. Her mom thanks Tom for his help. Tom feels warm inside his heart. He knows it is good to help others. Even a small act can bring a big smile. After a while, dark clouds come in the sky. The sun hides behind the clouds. Cool air starts to blow fast. A few drops of rain fall on the leaves. They pick up the mat and pack the bag fast. They walk back home before the rain gets hard. Inside the home, it is dry and warm. Rain taps softly on the glass window. Lulu wakes up and sits on the mat. She looks out at the rain with big green eyes. Tom takes out his drawing book and box of colors. He draws a big green tree and a blue pond. He draws five small ducks and a red kite. He shows the picture to his mom and dad. They say it looks very nice and neat. Soon the rain stops. A bright sun comes out again. A pretty arc of colors shines high in the sky. Tom runs to the door to look at it. It is red, gold, green, and blue. He calls his mom and dad to see it too. The air outside smells fresh and clean. Wet leaves shine like gold in the sun. Birds fly out from the trees and sing again. Tom feels very glad to live in this nice world. At night, his mom makes hot soup and rice. They sit together and eat a warm meal. After dinner, Tom puts his toys in his box. He puts his shoes in a neat line. He brushes his teeth well before bed. His dad sits by his bed and reads a short tale. The tale is about a brave little bird. Tom listens well and yawns twice. He closes his eyes with a happy smile. His mom turns off the light and says good night. Outside, the bright moon shines in the calm sky. The whole home is quiet and safe. Tom goes to sleep fast. It was a very simple and very good day.";

/**
 * Level 14 Story:
 * The Little Mango Tree (829 simple everyday words, no quotes)
 */
const LEVEL_14_STORY_PASSAGE =
  "Maya is a bright girl who lives in a clean village near a small river. Behind her house there is an open yard with soft brown soil. One warm summer day, her dad brought home five ripe yellow mangoes from the market. They were very sweet and juicy. After eating her mango, Maya washed the big flat seed with cool water. She showed the seed to her dad and asked if it could grow into a tree. Her dad smiled and told her that every big tree starts from one small seed. If she gave it water, sunlight, and patient care, it would slowly grow tall and give sweet fruit one day. That very afternoon, Maya picked up a small spoon and dug a neat hole in the corner of the sunny yard. She placed the seed gently in the soft soil and covered it up. Then she brought a small mug of water and poured it slowly over the spot. She promised herself to take care of it every single day. Each morning before school, Maya walked straight to the corner of the yard. She checked the soil with her finger. If the soil felt dry, she brought fresh water. If small weeds grew near the spot, she pulled them out with care. Days turned into weeks, yet nothing came out of the soil. Maya felt a little sad and asked her dad if the seed was lost. Her dad put a warm hand on her shoulder. He told her that good things always take time. Inside the dark soil, the tiny seed was waking up and sending small roots down. All it needed was steady care and a little more time. Three days later, after a light night rain, Maya ran outside early in the morning. Right there in the wet soil stood a tiny green shoot with two soft shiny leaves. Maya jumped with pure joy and called her mom and dad to see it. Her heart felt full of pride. That small green plant looked like magic to her. From that day onward, Maya became even more careful. She placed a ring of small stones around the baby plant so no stray goat or cow could step on it. Every morning she watered it with a smile. During the hot summer afternoons, she placed a thin dry stick beside it to keep the wind from bending the soft stem. Soon the school year began. Maya was busy with books, math sums, and writing practice. Sometimes she felt tired after coming home from class. Even on busy days, she never forgot her little plant. She watered it, cleaned the soil, and talked to it softly while checking each new leaf. One windy day, dark rain clouds filled the sky. Heavy rain fell for hours and strong wind shook the yard. Maya stood near the window and worried about her plant. When the rain slowed down, she ran outside with her umbrella. The little plant was bent to one side and mud covered its leaves. Maya carefully wiped off the mud, straightened the thin stem, and tied it loosely to the wooden stick. The next morning, the sun shone warm and bright. The plant stood tall and strong again. New green leaves opened wide toward the sky. Maya learned an important lesson that day. Care and effort do not stop when the weather turns rough. Staying steady during hard days makes everything stronger. Months passed and then years passed. Slowly, the little plant grew into a young tree with strong brown branches and thick green shade. Small birds began to rest on its branches during hot afternoons. In the fifth summer, Maya saw tiny yellow flowers blooming all over the tree. A few weeks later, small green mangoes appeared among the shiny leaves. By the end of May, the mangoes turned bright gold and smelled wonderful. Maya picked the first basket of ripe mangoes with her dad. She did not keep them all for herself. She gave sweet mangoes to her mom, her dad, her kind teacher, her best friends, and the old neighbors living next door. Everyone tasted the fruit and praised her patience and hard work. On a quiet Sunday evening, Maya sat under the wide cool shade of her own mango tree with a storybook in her hand. A gentle breeze moved the green leaves above her. She looked up at the tall branches and smiled. What started as one tiny seed and a few minutes of daily care had become a blessing for everyone around her. Maya understood that learning any new skill works in the exact same way. Whether it is reading a book, solving sums, or typing fast on a keyboard, real progress never happens in a single night. It grows quietly day by day through honest practice, calm focus, and steady patience. One day, without even noticing when it happened, small daily steps turn into a strong and lasting success.";

/**
 * Level 15 Story (1097 words — continuous flow, Enter locked)
 */
const LEVEL_15_STORY_PASSAGE =
  "Rohan is a happy boy who lives in a small quiet town. His home has a bright green door and a small yard in front. Every morning, Rohan walks to his school along a clean road lined with tall neem trees. His school is not very far, so he walks with his best friend, Aman. They talk about games, clouds, birds, and their class lessons while walking side by side. Rohan likes to watch older kids ride fast on shiny bicycles. Every time a bicycle bell rings on the road, Rohan stops for a second and smiles. He dreams of having a small bicycle of his own one day. On a sunny Saturday morning, his father asks him to come to the front yard. Rohan walks out slowly and rubs his sleepy eyes. Right beside the green gate stands a small blue bicycle with two clean black tires and a bright silver bell. Rohan opens his mouth wide with pure surprise. He runs up to the bicycle and holds the soft handle grips. His father smiles warmly and says this gift is for his good work at school and his helpful habits at home. Rohan hugs his father tight and thanks him again and again. His mother comes out holding a warm cup of tea and smiles at the happy sight. Rohan thinks riding a bicycle will be very easy. He sits on the soft seat, puts one foot on the pedal, and pushes forward. Before he can move two steps, the bicycle leans to the left side and falls gently onto the soft grass. Rohan laughs at himself and gets right back up. His father laughs softly too and says that every new skill feels wobbly on the first day. Nobody learns to ride without leaning, wobbling, and trying one more time. His father holds the back of the seat with a steady hand and tells Rohan to keep his eyes straight ahead, not down at his shoes. They move slowly down the quiet lane behind their house. The air feels cool and fresh in the morning sun. Rohan pedals carefully while his father walks beside him and keeps the seat level. After a few turns, Rohan begins to feel a little braver. He presses the pedals a bit faster and listens to the soft hum of the spinning wheels. Once in a while, the front wheel swings left or right, so he turns the handle gently to keep the bicycle straight. His father tells him to breathe calmly and stay relaxed. Tight hands make the handle shake, while calm hands keep the ride smooth. On the next morning, Rohan wakes up even earlier than usual. He puts on his blue shoes, washes his face with cool water, and eats a warm banana before stepping outside. Aman comes over to watch him practice. They take the bicycle to the wide flat park road where there are no busy cars or trucks. Rohan gets on the seat, looks straight forward, and begins to pedal. His father jogs behind him holding the seat lightly. Soon, his father quietly lets go without telling Rohan. Rohan keeps pedaling smoothly down the lane, smiling wide as the gentle breeze brushes past his ears. After moving a long way down the road, Rohan glances back and sees his father standing far behind, clapping both hands with a big smile. Rohan realizes he is riding all by himself. His heart jumps with joy and excitement. He suddenly feels nervous, twists the handle too fast, and slows down near a soft patch of green grass. His feet touch the ground safely, and Aman runs up cheering loud. Both friends laugh and clap together. That small moment feels like a huge win because Rohan kept trying even after falling on the very first day. Over the next week, Rohan practices every evening after finishing his school homework. First, he learns how to start smoothly without needing anyone to push the seat. Next, he learns how to turn cleanly around wide corners without putting his foot down. Finally, he practices using the hand brakes gently so the bicycle stops smoothly instead of stopping with a sudden jerk. Every evening his hands feel stronger and his balance grows steadier. His mother watches from the front window and feels proud seeing how patient her son has become. One bright Friday evening, Rohan takes his blue bicycle to the small shop near the park to buy fresh bread and milk for his mother. He rings the silver bell politely whenever people walk ahead on the narrow path. A small girl sitting near a tree waves at him as he rides past. Rohan waves back with a cheerful smile and keeps both eyes safely on the road. When he returns home with the neat cloth bag tied to the front basket, his mother hugs him warmly and says he has become a very helpful and careful rider. Later that month, Rohan helps his younger cousin learn the same lessons inside the flat park. His cousin feels shy and scared after wobbling once on the grass. Rohan smiles kindly and shares the simple tip his father once gave him. He tells his cousin to look forward, keep breathing calmly, and enjoy each slow turn of the pedals. Soon his cousin rides across the green park path laughing with pure happiness. Watching someone else smile because of his help feels even better than riding fast all alone. At the end of the summer, the town organizes a slow bicycle ride for young kids inside the park. There is no rush and no push to be first. The goal is simply to ride safely, stay inside the lane, and finish with calm control. Rohan keeps a steady pace from start to finish, ringing his little bell politely at every bend. When he reaches the final white line, everyone claps warmly for all the riders. Rohan parks his blue bicycle carefully beside the bench and wipes a light drop of dust from the silver bell. That night, Rohan lies down on his bed feeling calm and thankful. He thinks about how hard the bicycle looked on that very first morning when he tipped right onto the grass. Yet day by day, small tries turned fear into joy and wobble into balance. Whether someone is learning to ride a bicycle, read a thick book, or type words on a keyboard, steady practice always wins in the end. With calm hands, patient eyes, and a cheerful heart, every beginner can ride smoothly down any road ahead.";

/**
 * Level 16 Story (1042 words — continuous flow, Enter locked)
 */
const LEVEL_16_STORY_PASSAGE =
  "Every summer vacation, Meera travels with her family to her grandma's cozy brick house near the edge of a green village. The house has a wide open porch, wooden swing, cool mud courtyard, and a tall jamun tree leaning softly over the back wall. Meera loves visiting Grandma because mornings there feel slow, peaceful, and warm. There is no loud city traffic, no rushing horn, and no heavy alarm clock waking everyone before sunrise. Instead, bright sparrows chirp outside the window while the gentle smell of fresh ginger tea drifts smoothly across the hall. One afternoon in late July, dark gray clouds slowly gather above the mango orchard behind the village. A cool wind sweeps across the courtyard, shaking ripe purple jamun fruits gently down onto the clean stone floor. Meera runs indoors with her brother, Kabir, just before the very first heavy drops tap softly on the tin roof. Within minutes, the soft tapping turns into a steady cheerful drumbeat across the entire village. Rain pours cleanly down the clay roof tiles and streams into the small garden drain like a tiny silver river. Meera and Kabir sit together on the wooden swing on the covered porch, watching the green leaves shine bright beneath the falling rain. Grandma brings out two warm plates filled with crisp onion fritters and small steel cups of hot milk. She pulls a low wooden stool close to the swing and sits down with a soft smile. Rainy afternoons always make Grandma think about calm stories from her own childhood many years ago. Both children lean forward happily because nobody tells warm village tales quite like Grandma. Grandma begins with a simple tale about the small clay pond at the center of the village. When she was a little girl, there were no smooth roads or bright street lamps along the path to her school. On rainy mornings, children carried banana leaves over their heads and walked carefully across wet mud ridges side by side. Whenever a small child slipped into a shallow puddle, older friends quickly reached out a steady hand, laughed off the mud, and walked together until they reached the warm school veranda. Outside the porch, the rain grows calmer and turns into a fine cool mist. Meera notices a tiny paper boat floating bravely inside the shallow water channel beside the garden wall. Grandma smiles and fetches a stack of clean old newspapers from the wooden shelf inside the living room. She shows Meera and Kabir how to fold neat square corners into crisp triangular caps and then open them gently into sturdy little boats. Kabir's first boat leans a little to one side, so he tries again slowly until both folds match smoothly. Once six neat paper boats line up along the porch step, the children step carefully into the courtyard wearing their rubber slippers. They place the boats gently onto the clear flowing stream along the stone edge. One blue boat spins twice near a small leaf, slips past a smooth pebble, and sails bravely toward the garden gate. Meera claps both hands and cheers softly as her boat stays ahead of Kabir's larger newspaper ship. Even Grandma watches from the doorway, laughing softly at the children's simple joy. Later in the afternoon, the electricity fades out quietly across the village, as it often does during steady monsoon winds. Instead of feeling bored or upset, Kabir brings out a box of thick wax crayons and a stack of clean drawing sheets. Grandma lights a safe small lantern and places it right in the center of the smooth wooden mat. The soft golden glow makes the quiet room feel cozy, safe, and full of calm warmth. Meera draws a big green hill covered with rain clouds, a bright purple jamun tree, and two tiny smiling boats racing along a blue stream. Kabir draws the cozy porch with Grandma's wooden swing and adds tiny flying birds returning gently toward their dry nests. When both drawings are complete, Grandma holds them up beside the lantern light and praises the bright colors and neat lines. She pins both sheets carefully onto the wooden board beside the kitchen door so every neighbor who drops by tomorrow can admire their rainy day art. The children feel proud seeing their simple drawings shine warmly on the wall. By early evening, the rain stops completely and leaves behind a sweet scent of cool wet earth. Soft pale light breaks through the opening clouds in the western sky, painting the puddles gold and orange. Grandma takes the children out to the front gate for a short careful walk along the clean village lane. Water drops sparkle like tiny beads on every blade of grass, and cheerful frogs sing softly near the roadside ditch. Everything around them looks freshly washed, quiet, and peaceful. They stop briefly beside the neighbor's doorway to deliver a warm steel bowl of fresh ginger soup to an elderly uncle who lives alone. The uncle opens his wooden door with a bright grateful smile and thanks Grandma warmly for thinking of him on such a chilly evening. Meera notices how happy that small bowl of soup makes the old man's eyes look. Grandma explains softly on the walk back that caring for neighbors during stormy weather keeps an entire village warm from inside. Back home, Grandma prepares simple hot khichdi with yellow lentils, soft rice, and a tiny spoon of golden ghee. The family eats together around the wide floor mat, sharing laughter, gentle jokes, and calm thanks for the cozy day. After dinner, Meera rinses her steel plate neatly, folds her drawing crayons back inside the box, and lies down beside the window listening to the soft evening breeze drifting through the damp jamun leaves. Before falling asleep, Meera thinks warmly about how special that simple rainy afternoon felt. There was no fancy screen, no crowded mall, and no noisy game machine anywhere in the house. Yet folded paper boats, bright crayons, warm fritters, Grandma's gentle voice, and one kind bowl of soup filled the whole day with lasting happiness. Real joy rarely hides inside big noisy plans; it often waits quietly inside small, loving moments shared calmly with the people we care about most.";

/**
 * Level 17 Story (1105 words, 12 paragraphs — Enter required between paragraphs)
 */
const LEVEL_17_STORY_PASSAGE = [
  "At the start of the new school term in July, the science teacher of Green Valley School walked into Class 6 carrying a small wooden basket. Inside the basket sat neat packets of tomato, marigold, spinach, and bean seeds, along with 4 small iron trowels and a roll of clean cotton twine. The teacher placed the basket gently on her wooden desk and smiled warmly at the 28 curious students looking straight ahead. She announced a fun new plan for the sunny empty patch located right behind the school library wall. That quiet patch of dry ground would soon become the school's very own green garden!",
  "Many students felt excited right away, while a few wondered how hard the work might be. The teacher drew a simple map on the blackboard showing 4 neat rows, each about 10 feet long. Row 1 would hold bright orange marigolds, Row 2 would hold fresh green spinach, Row 3 would hold climbing beans, and Row 4 would hold sweet red tomatoes. Every group of 7 students received charge of one full row. Each group picked a calm team leader whose job was to write daily garden notes inside a small ruled notebook.",
  "The very first Friday afternoon was spent clearing dry sticks, small pebbles, and tangled weeds from the patch. Students wore old cloth caps to shade their eyes and worked together side by side in neat steady order. One student loosened the hard brown soil with a small hand fork; another carried dry leaves into a neat corner pile to turn into rich compost later. At first, the dusty patch looked bare and plain, yet after 45 minutes of teamwork, the 4 straight rows looked tidy, soft, and ready for seeds.",
  "On the following Monday morning, each team planted its chosen seeds carefully. The teacher explained that seeds do not like being buried too deep or packed too tight. Each tiny seed needs room to breathe, soft soil on top, cool water, and gentle morning sunlight. Students counted exact spacing along the cotton twine and dropped 1 or 2 seeds neatly into each shallow finger hole. Then they covered every hole lightly and sprinkled clean water using tin watering cans fitted with soft shower spouts.",
  "For the first 10 days, nothing appeared above the damp brown soil. A few impatient students checked their rows 3 times every day and asked whether the seeds were sleeping too long. The teacher laughed softly and reminded them that good things grow quietly underground before anyone sees them above. Strong roots always stretch downward first so the future plant can stand tall against hot wind and steady rain. That calm reminder helped the students stay patient and keep watering gently every single morning.",
  "On day 12, right after a light evening shower, the very first group let out a cheerful shout near Row 3. Two tiny pale green bean shoots had pushed cleanly up through the wet earth! By the end of that week, bright green sprouts stood proudly across all 4 rows like tiny flags welcoming the sun. Every student rushed behind the library during lunch break simply to peek at the newest leaves and measure tiny stems using a small plastic ruler.",
  "Over the next 6 weeks, the garden turned into the happiest classroom in the whole school. Each morning before the 8 o'clock assembly bell, two students from each team checked soil moisture, pulled out sneaky tiny weeds, and watered dry corners cleanly. They recorded simple numbers inside their team notebooks: height of the tallest plant, number of fresh leaves, and daily weather notes. Soon the students realized that steady daily care kept plants far healthier than forgetting them all week and pouring too much water on Friday.",
  "One warm Thursday afternoon, dark storm clouds rolled across the school field and heavy wind shook the tall neem trees near the boundary wall. Rain fell hard for nearly 2 hours after school closed. The next morning, the teams hurried anxiously behind the library expecting to find flattened stems. A few tall bean vines had indeed leaned slightly to one side, and mud splattered the lower tomato leaves. Instead of feeling sad, the students calmly tied slim bamboo sticks beside the leaning vines and wiped gentle leaves clean with wet cloth squares. Within 3 days, every single row stood bright, strong, and proud once again.",
  "By late October, bright orange marigolds bloomed warmly along Row 1, drawing cheerful yellow butterflies into the schoolyard every morning. Fresh spinach leaves grew wide and dark green along Row 2, while tiny yellow flowers opened along the climbing bean and tomato plants. Before long, small green tomatoes turned glossy red under the crisp autumn sun. The students beamed with quiet pride as the principal walked behind the library, inspected all 4 neat rows, and praised their steady teamwork before the whole morning assembly.",
  "On harvest day in November, the class picked 2 clean baskets of fresh spinach, 1 bowl of crisp green beans, and nearly 30 shiny red tomatoes! The students did not take the harvest home alone. Instead, they carried the baskets straight to the school kitchen so the warm midday meal could shine with fresh vegetables grown by their own hands. Every student who tasted that lunch smiled wider than usual, knowing those bright flavors came from weeks of patient effort.",
  "Before winter break began, the teacher gathered all 28 students on the clean grass edge beside the blooming marigold row. She asked what single lesson the garden had taught them best. One quiet boy raised his hand and smiled softly. He said the garden proved that tiny daily steps matter far more than big rushing bursts on one single day. Another girl added that helping each other makes heavy work feel light and cheerful. The teacher nodded warmly, closing the little green notebook on a season filled with dirt, sunlight, learning, and lasting joy.",
  "During the final school assembly on Friday morning, the principal invited all 4 garden leaders to stand on the sunny wooden stage. Each group received a neat certificate printed on thick cream paper along with 1 fresh packet of winter carrot seeds for the next term. Younger students from Classes 3 and 4 clapped loudly and asked when they could visit the garden patch to learn how to plant seeds and water rows properly. The older students gladly agreed to show them around every Tuesday afternoon. Watching younger children bend down carefully to touch soft green leaves made the class realize that sharing what you learn turns one small project into a gift for the whole school.",
].join("\n");

/**
 * Level 18 Story (1115 words, 14 paragraphs — Enter required between paragraphs)
 */
const LEVEL_18_STORY_PASSAGE = [
  "On a crisp Sunday evening in November, Ananya walked home from her piano class along the quiet tree-lined lane beside Sunrise Park. The street lamps had just blinked on with a soft yellow glow, and cool wind carried fallen dry leaves across the clean footpath. Near the tall iron park gate, Ananya paused instantly when she heard a tiny soft whimper coming from behind a low green bush. She crouched down gently, looked past the cool leaves, and spotted a small brown puppy shivering quietly inside the corner shadow.",
  "The puppy looked barely two months old, with floppy dark ears, soft dusty paws, and round nervous eyes. It wore a thin red cloth collar around its neck, though there was no metal name tag attached. Ananya looked carefully up and down the wide lane, expecting to see a worried owner calling out nearby. Only a few evening walkers passed calmly under the street lamps. Nobody seemed to be looking behind the bushes at all.",
  "Ananya spoke in a calm, gentle voice so the little puppy would not feel scared. \"Hello there, little friend. Are you lost?\" She reached into her cloth bag, pulled out a clean paper napkin, and broke off a tiny piece of the plain biscuit she had saved after class. The hungry puppy sniffed carefully, wagged its tiny tail once, and stepped bravely out of the bush to eat the crumb right beside her shoe. Ananya smiled warmly and gently lifted the small bundle into her arms.",
  "Knowing her home sat only three short blocks down the road, Ananya walked carefully while keeping the puppy tucked warmly against her jacket. When she rang the doorbell, her father opened the front door and looked down in mild surprise. Ananya explained calmly how she had found the shivering puppy behind the park gate with a red collar and no owner nearby. Her mother brought out a shallow steel bowl of clean warm water and placed an old soft cotton towel inside a clean cardboard box near the veranda corner.",
  "The little puppy drank eagerly, shook two tiny droplets off its wet nose, and curled neatly onto the soft towel. Ananya's father smiled kindly and reminded her that the red collar showed somebody in the neighborhood surely loved this little dog and might be searching nervously right now. Keeping him safe and warm tonight was the right thing to do, and tomorrow morning they would work hard to find his real home.",
  "After dinner, Ananya took a clean white chart sheet and a dark blue marker. In clear neat letters, she wrote: \"Found Small Brown Puppy Near Sunrise Park Gate! Red cloth collar, friendly and safe.\" Beneath the message, her father carefully wrote his phone number and their lane address so the worried owner could contact them safely. They made four neat paper copies and tucked them safely inside clear plastic sleeves so morning dew would not smudge the ink.",
  "Early Monday morning before school, Ananya and her father walked along the lane around Sunrise Park. They neatly pinned one clear notice beside the park main board, one near the neighborhood milk booth, one outside the corner bakery, and one near the busy medical shop. The friendly milkman nodded warmly when he read the note and promised to tell every morning customer who walked past asking about a missing pet.",
  "During school hours that day, Ananya kept wondering whether the puppy's family had spotted any of their four notices yet. As soon as she walked back home that afternoon, her mother greeted her at the gate with a cheerful wink. \"Guess what? Someone called your father ten minutes ago!\" Ananya's eyes brightened instantly. A worried young boy named Aarav and his mother had seen the clear blue notice near the corner bakery and recognized the thin red collar immediately.",
  "Twenty minutes later, the front doorbell rang softly. Ananya opened the door to see a smiling mother standing beside a boy who looked nervous yet hopeful. The moment Ananya stepped aside and placed the brown puppy gently onto the clean veranda floor, the little dog froze for a single second, barked joyfully twice, and dashed straight into Aarav's open arms! Aarav hugged his pet tightly while happy tears sparkled in the corners of his eyes.",
  "Aarav explained that the puppy's name was Bruno, and he had slipped quietly under their open garden gate on Sunday afternoon while chasing a bright butterfly down the lane. Their whole family had searched street after street until late night with flashlights, growing more worried with every passing hour. \"Thank you so much for keeping him safe!\" Aarav's mother said warmly, pressing a neat box of homemade laddoos into Ananya's hands.",
  "Ananya smiled brightly and gently patted Bruno's soft floppy ear one final time before saying goodbye. As Aarav clipped a fresh shiny name tag onto the red collar with his phone number written clearly on the back, both kids laughed happily at how fast Bruno's little tail spun around. Watching the boy walk cheerfully back toward his own house made Ananya's heart feel wonderfully light and warm.",
  "That night, Ananya folded away the leftover blue marker and smiled at the empty cardboard box beside the veranda door. Sometimes helping someone back to their own home feels far richer than keeping something cute for yourself. A calm heart, a few minutes of care, and one clear little paper note had turned a chilly lonely evening into the happiest reunion on the whole street.",
  "The following Saturday morning, Ananya walked back along the same sunny lane beside Sunrise Park on her way to piano class. Near the corner bakery, she heard a cheerful bright bark echoing right across the quiet footpath. Aarav waved excitedly from the front gate while Bruno trotted happily beside his shoes, wearing the same red cloth collar with the shiny new metal tag gleaming warmly in the sun. Aarav invited Ananya inside for a cool glass of sweet lime juice, and both families laughed warmly while watching the playful puppy chase a rolling rubber ball across the green lawn. From that day forward, Ananya gained not just a cheerful little park friend, but two kind new neighbors right down the street!",
  "On her walk back home later that afternoon, the park looked brighter and friendlier than ever before. She waved at the smiling milkman, paused briefly near the iron gate where she had heard that tiny whimper only a week ago, and felt deeply grateful that she had stopped to look behind the bush. Good things rarely wait inside big loud moments; they often hide quietly in small acts of kindness done right when nobody else is looking.",
].join("\n");

/**
 * Level 19 Story (1099 words, 13 paragraphs — Enter required between paragraphs)
 */
const LEVEL_19_STORY_PASSAGE = [
  "Early on a bright Saturday morning in December, Ravi woke up before his alarm rang at 6 o'clock. Today was a special weekend trip he had waited for all month! His family was taking the morning state bus up to Oak Hill, a peaceful small town resting 65 kilometers above the busy plain. Ravi packed his small canvas bag with care: a warm wool cap, a clean water bottle, a small packet of roasted peanuts, and a pocket notebook to sketch tall green trees.",
  "By 6:45 a.m., Ravi stood with his parents and younger sister, Neha, at Platform 3 of the clean town bus stand. Fresh winter sunlight slanted gently over the tiled roof while shopkeepers lifted wooden shutters and poured steaming cups of sweet tea. Soon the blue hill bus rolled smoothly into the bay, displaying a crisp yellow board reading \"Oak Hill Express: 7:00 Departure.\" The driver greeted waiting passengers politely, checked the side mirrors, and gave one quick cheerful beep as the last ticket bag went neatly inside the rack.",
  "Ravi grabbed the window seat on the right side, right behind the middle door. As the bus pulled cleanly out onto the highway, town shops slowly gave way to wide golden mustard fields glistening with soft morning dew. Tiny white birds hopped lightly along clean farm fences, and farmers walked toward their fields carrying steel milk cans on bicycles. Ravi pulled out his pocket notebook and wrote the starting time cleanly at the top: \"Left Town at 7:02!\"",
  "After nearly 30 minutes across the flat valley road, the road began to tilt softly upward into smooth gentle curves. Thick green pine and oak trees replaced open farm fields on both sides. The cool hill breeze brushed softly through the tiny open gap at the top of Ravi's sliding window. Neha clapped happily when the conductor pointed out a shiny curved bridge stretching neatly over a sparkling clear mountain stream far below the stones.",
  "\"Look, Ravi! The cars down there look like tiny toy boxes!\" Neha laughed, pressing her chin gently near the window edge. Their mother smiled and handed both children crisp warm parathas wrapped neatly inside clean brown paper. Halfway up the winding slope, the bus stopped for a short 15 minute tea break beside a clean roadside rest stop overlooking the wide valley. Passengers stepped out warmly to stretch their legs, wash their faces with icy hill water, and admire the glowing clouds drifting right beside the distant green peaks.",
  "A friendly elderly traveler sitting across the aisle chatted gently with Ravi's father during the rest break. He shared stories about walking those very mountain paths 40 years ago before smooth roads and blue buses connected the hilltop villages to the town below. Back then, carrying a single sack of warm rice up the steep trail took nearly half a day! Hearing that simple story made Ravi appreciate the smooth road, sturdy stone walls, and careful driver guiding their bus calmly around every sharp bend.",
  "Once everyone climbed back inside, the driver checked the seat count, shut the sliding door firmly, and started smoothly up the final climbing curves. Sunlight sparkled brilliantly between tall deodar branches, casting playful striped shadows across the red wooden floor. At sharp bends, the driver slowed politely, tapped the brass horn twice to warn oncoming vans, and hugged the safe inner side of the lane without ever rushing. Calm skill behind the wheel made the entire steep journey feel gentle, safe, and steady.",
  "Right at 9:15 a.m., the blue bus glided cleanly into the sunny stone square at the center of Oak Hill. Cool crisp mountain air greeted them instantly as they stepped onto the neat cobbled ground. Tall colorful prayer flags fluttered softly beside an old brick clock tower, and the sweet warm smell of fresh baked buns drifted gently from a cozy corner bakery. Every face around the little square looked unhurried, bright, and cheerful.",
  "They spent the morning strolling slowly along the wide ridge path overlooking distant snowy peaks glowing white against the deep blue sky. Ravi paused on a wooden bench near a tall pine tree to sketch the curved road winding gracefully up through the valley below. Neha gathered 5 smooth brown pine cones neatly inside her scarf to decorate their study table back home. Around noon, they enjoyed warm soup and soft fresh bread inside a sunlit wooden cafe overlooking the quiet green orchard.",
  "Before heading back down to the bus square at 3 o'clock, Ravi bought a small postcard showing the blue morning bus turning gracefully beside the old stone bridge. On the clean blank back, he wrote a short note to his best friend back in town: \"The hills are bright and cool today! Next holiday, let us ride this morning bus together!\" He dropped the card carefully into the bright red postbox standing right beside the bakery corner.",
  "As the bus rolled softly back toward the wide golden plain under the late afternoon sun, Neha rested her sleepy head calmly on her mother's shoulder. Ravi glanced out the window one final time at the tall green peaks fading warmly into pale orange clouds. He smiled peacefully, feeling grateful for a simple, unforgettable day filled with good roads, kind people, cool air, and quiet mountain beauty. Even the longest journey feels bright and smooth when you sit calmly by the window and enjoy every single gentle curve along the way!",
  "By 5:40 p.m., the blue bus arrived smoothly back at Platform 3 of their home town bus stand. The evening air smelled softly of warm roasted corn, sweet tea, and dry winter dust. Before stepping down the front stairs, Ravi paused politely and thanked the driver and conductor for such a calm, safe ride up and down the hills. Both men smiled warmly and wished the family a happy weekend. Carrying his small canvas bag, 5 pine cones wrapped carefully in a scarf, and a notebook packed with bright mountain sketches, Ravi walked home feeling rested, inspired, and eager to tell his best friend all about the glowing snowy peaks!",
  "That evening after dinner, Ravi placed the smoothest pine cone neatly beside his study clock on the wooden desk. Whenever schoolwork or daily typing practice felt long during chilly winter mornings, one glance at that little forest souvenir reminded him of the winding hill bus climbing calmly around every bend. Reaching a high place never happens in one giant jump; it happens smoothly, curve by curve, with steady hands, bright eyes, and calm patience right from the very first morning mile!",
].join("\n");

/**
 * Level 20 Capstone Story:
 * A Trip to the Town Fair — book-style paragraphs with Enter between each paragraph.
 * Includes numbers (0-9), capitals, and common keyboard punctuation/symbols (.,;:'"?!/-).
 */
const LEVEL_20_STORY_PASSAGE = [
  'On Sunday, 14 June 2026, Ravi woke up early at 7:00 a.m. Today was a big day: his family was going to the annual town fair! He packed a small bag with simple items: a water bottle, a cap, a clean towel, and his mom\'s shopping list.',
  '"Are you ready, Ravi?" his dad called from the gate.',
  '"Yes, Dad! I am coming in 2 minutes," Ravi replied with a wide smile.',
  'They left home at 7:30 a.m. and walked to Bus Stop No. 4. Soon, Bus 12 arrived right on time; the ticket cost Rs. 20 for adults and Rs. 10 for kids. The ride took nearly 45 minutes, passing green fields, small ponds, and neat tea stalls. By 8:15 a.m., they stepped into the bright fair ground near Gate 3.',
  'Wow, the fair looked so colorful! Flags waved in the cool air; music played near the main stage; happy kids ran left and right. Ravi\'s sister, Neha, pointed toward a tall ride and asked, "Can we try the Ferris wheel? Please, Mom!"',
  'Their mom laughed and checked the board: "Entry Fee: Rs. 30/person. Open: 8:00 a.m. to 9:00 p.m." She bought 4 tickets and paid Rs. 120 in total. Wait - she checked her change carefully. The shopkeeper gave back Rs. 80 from a Rs. 200 note; everything was 100% right.',
  'Up in the sky, the view felt amazing! From 50 feet high, the tents looked like tiny toy boxes. Ravi saw the north/south road, the old clock tower, and the curved river shining under the sun. He did not feel scared at all; he waved at the ground and shouted, "Look, Neha! I can see our school bus!"',
  'After the ride, everyone felt hungry. They walked to the food lane near Block B-5. There were rows of neat shops: sweet shop, fruit stall, snack corner, and juice bar. Ravi ordered 2 plates of hot samosa (Rs. 15 each); Neha picked fresh mango juice for Rs. 25; their parents shared warm tea and biscuits for Rs. 40.',
  'Near the juice bar, Ravi spotted a small book stall run by an old man named Mr. Das. The sign on the wooden table read: "Good Books Build Good Minds: 10% Off Today." Ravi flipped through 3 easy books on space, birds, and coding. At last, he picked a slim notebook and a short storybook priced at Rs. 90; with the 10% discount, it cost just Rs. 81.',
  '"Do you read every day, beta?" Mr. Das asked kindly.',
  '"Yes, Uncle! Reading/writing for 30 minutes every evening is my daily habit," Ravi said proudly.',
  'Next, they visited the craft zone (Rows 6, 7, and 8). Local artists showed clay pots, wooden toys, bright cloth bags, and handmade lamps. Ravi\'s mom bought 2 small clay lamps for Rs. 60 and a blue cloth bag for Rs. 150. Each item looked simple, strong, and neatly made.',
  'At 11:45 a.m., they saw a small boy standing alone near Pole 9, crying softly. He held an empty red balloon string in his hand. Ravi bent down gently and asked, "What is your name? Where is your mom/dad?"',
  'The boy sniffled and said, "My name is Raju. I am 6 years old. I lost my dad near the toy shop."',
  'Ravi\'s dad held Raju\'s hand safely and walked straight to the Help Desk (Room 1/A) near the main gate. Within 5 minutes, an announcement rang out on the speaker. Soon, Raju\'s worried father ran to the desk, hugged his son tight, and thanked Ravi\'s family again and again.',
  '"Helping someone in need is the best gift you can give," Ravi\'s dad said as they walked toward the exit.',
  'Before catching the 1:30 p.m. return bus, Ravi bought 1 small red balloon for himself and 1 yellow balloon for Neha. They reached home by 2:15 p.m., tired yet smiling from ear to ear.',
  'That evening, Ravi opened his new notebook and wrote the date at the top: "Sunday, 14/06/2026." Underneath, he listed 3 simple lessons from the day: stay calm in crowds; speak politely to everyone; and always help others when you can. It was not just a fun trip - it was a bright memory he would keep forever!',
].join("\n");

export const englishBeginnerPassages: PassageLevel[] = Array.from(
  { length: 20 },
  (_, index) => {
    const level = index + 1;
    if (level === 1) {
      return {
        level: 1,
        language: "english",
        track: "beginner",
        title: "Home Row Practice ( asdf ;lkj fdsa jkl; )",
        text: LEVEL_1_HOME_ROW_PASSAGE,
      };
    }
    if (level === 2) {
      return {
        level: 2,
        language: "english",
        track: "beginner",
        title: "Home Row Full ( asdfgf ';lkjhj )",
        text: LEVEL_2_HOME_ROW_FULL_PASSAGE,
      };
    }
    if (level === 3) {
      return {
        level: 3,
        language: "english",
        track: "beginner",
        title: "Home Row Words",
        text: LEVEL_3_HOME_ROW_WORDS_PASSAGE,
      };
    }
    if (level === 4) {
      return {
        level: 4,
        language: "english",
        track: "beginner",
        title: "Top Row Practice ( qwert poiuy )",
        text: LEVEL_4_TOP_ROW_PASSAGE,
      };
    }
    if (level === 5) {
      return {
        level: 5,
        language: "english",
        track: "beginner",
        title: "Top Row Words",
        text: LEVEL_5_TOP_ROW_WORDS_PASSAGE,
      };
    }
    if (level === 6) {
      return {
        level: 6,
        language: "english",
        track: "beginner",
        title: "Bottom Row Practice ( zxcvb /.,mn )",
        text: LEVEL_6_BOTTOM_ROW_PASSAGE,
      };
    }
    if (level === 7) {
      return {
        level: 7,
        language: "english",
        track: "beginner",
        title: "Sentence Practice ( a to z )",
        text: LEVEL_7_PANGRAM_SENTENCES_PASSAGE,
        loopWithNewline: true,
      };
    }
    if (level === 8) {
      return {
        level: 8,
        language: "english",
        track: "beginner",
        title: "Home, Upper & Lower Words",
        text: LEVEL_8_MIXED_WORDS_PASSAGE,
      };
    }
    if (level === 9) {
      return {
        level: 9,
        language: "english",
        track: "beginner",
        title: "Number Practice ( 0 to 9 )",
        text: LEVEL_9_NUMBER_PASSAGE,
      };
    }
    if (level === 10) {
      return {
        level: 10,
        language: "english",
        track: "beginner",
        title: "Shift Key Practice",
        text: LEVEL_10_SHIFT_ALPHABET_PASSAGE,
      };
    }
    if (level === 11) {
      return {
        level: 11,
        language: "english",
        track: "beginner",
        title: "Symbol Practice",
        text: LEVEL_11_SYMBOLS_PASSAGE,
      };
    }
    if (level === 12) {
      return {
        level: 12,
        language: "english",
        track: "beginner",
        title: "Word Practice",
        text: LEVEL_12_CAPITAL_WORDS_PASSAGE,
      };
    }
    if (level === 13) {
      return {
        level: 13,
        language: "english",
        track: "beginner",
        title: "A Good Day at Home",
        text: LEVEL_13_STORY_PASSAGE,
      };
    }
    if (level === 14) {
      return {
        level: 14,
        language: "english",
        track: "beginner",
        title: "The Little Mango Tree",
        text: LEVEL_14_STORY_PASSAGE,
      };
    }
    if (level === 15) {
      return {
        level: 15,
        language: "english",
        track: "beginner",
        title: "The Little Blue Bicycle",
        text: LEVEL_15_STORY_PASSAGE,
      };
    }
    if (level === 16) {
      return {
        level: 16,
        language: "english",
        track: "beginner",
        title: "A Rainy Day at Grandma's House",
        text: LEVEL_16_STORY_PASSAGE,
      };
    }
    if (level === 17) {
      return {
        level: 17,
        language: "english",
        track: "beginner",
        title: "The School Garden Project",
        text: LEVEL_17_STORY_PASSAGE,
        loopWithNewline: true,
      };
    }
    if (level === 18) {
      return {
        level: 18,
        language: "english",
        track: "beginner",
        title: "The Lost Puppy Near the Park",
        text: LEVEL_18_STORY_PASSAGE,
        loopWithNewline: true,
      };
    }
    if (level === 19) {
      return {
        level: 19,
        language: "english",
        track: "beginner",
        title: "A Morning Bus Ride to the Hills",
        text: LEVEL_19_STORY_PASSAGE,
        loopWithNewline: true,
      };
    }
    if (level === 20) {
      return {
        level: 20,
        language: "english",
        track: "beginner",
        title: "A Trip to the Town Fair",
        text: LEVEL_20_STORY_PASSAGE,
        loopWithNewline: true,
      };
    }
    throw new Error(`Missing English Beginner passage for level ${level}`);
  }
);
