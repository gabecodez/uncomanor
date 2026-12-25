import credits from "./credits.json";

export const subjects = {
  Science: "Look up at the night sky and trace what you see back to light, motion, and matter.",
  History: "Investigate the decisions, inventions, and turning points that changed how people lived.",
  Technology: "Follow a message through the systems that connect our computers and phones.",
  Politics: "Follow a vote, a bill, or a nomination through the institutions of American government.",
  Culture: "Learn to read a painting, a print, or a poem by looking closely at the artist’s choices.",
};

type Entry = {
  id: keyof typeof credits;
  topic: keyof typeof subjects;
  title: string;
  summary: string;
  alt: string;
  credit: string;
  license?: "3.0" | "4.0";
  sources: Record<string,string>;
  text: string;
};

const entries: Entry[] = [
{
  id: "aurora", topic: "Science",
  title: "What Causes the Northern Lights?",
  summary: "A burst of green light over Alaska begins with activity on the Sun. The color tells us which gases are glowing and how high they are.",
  alt: "Green curtains of aurora over snowy trees at Eielson Air Force Base in Alaska",
  credit: "Joshua Strang, U.S. Air Force",
  sources: {
    "NASA • Auroras": "https://science.nasa.gov/sun/auroras/",
    "NASA • The atmosphere after dark": "https://science.nasa.gov/sun/the-atmosphere-after-dark/",
  },
  text: `The northern lights appear when energetic particles, mostly electrons, strike oxygen and nitrogen high in Earth’s atmosphere. The collisions give those gases energy. As the atoms and molecules return to lower energy states, they release some of that energy as visible light.

## How the Sun sets the stage

The Sun continually releases a stream of charged particles called the solar wind. It carries a magnetic field with it. When that field lines up favorably to interact with Earth’s magnetic field, energy can enter the region of space around Earth called the magnetosphere.

On the side of Earth facing away from the Sun, the solar wind stretches the magnetosphere into a long tail. Energy stored there can be released in bursts. Some electrons accelerate toward Earth, spiraling along magnetic field lines until they reach the upper atmosphere.

That route explains an odd feature of aurora maps. The most active regions often form rings around the magnetic poles. A person directly under one of those rings can see a bright display while someone closer to the pole sees very little. During a strong geomagnetic storm, the rings can widen toward the equator.

## Why green is so common

At around 100 to 200 kilometers above the ground, atomic oxygen produces the familiar green glow. Higher up, oxygen can also give off red light. The red emission takes longer to occur. In denser air a second collision often takes the energy away before the atom has a chance to emit red light. Thin air gives it time.

Nitrogen adds blue and pink tones, sometimes along the lower edges of a bright curtain. A single photograph can record light from several heights at once, so color alone gives only a rough estimate of altitude.

## What makes a curtain move?

Imagine looking at a long, rippled sheet of light edge on. Where the sheet folds back on itself, you see more glowing gas along the same line of sight. Those sections look like bright vertical rays. Changes in where electrons enter the air can send a ripple racing across the sky.

A camera can reveal another surprise. During a long exposure it collects faint light for several seconds. Your eyes in low light rely heavily on cells that are sensitive to brightness and poor at distinguishing colors. The same arc may look gray to you and green on a screen.`
},
{
  id: "rome", topic: "History",
  title: "Why Did the Roman Empire Fall?",
  summary: "The year 476 marks the end of one imperial court. The eastern half of the Roman world had almost a thousand years ahead of it.",
  alt: "The surviving outer wall and arches of the Colosseum in Rome",
  credit: "FeaturedPics", license: "4.0",
  sources: {
    "World History Encyclopedia • Fall of the Western Roman Empire": "https://www.worldhistory.org/article/835/fall-of-the-western-roman-empire/",
    "World History Encyclopedia • North Africa during the classical period": "https://www.worldhistory.org/article/293/north-africa-during-the-classical-period/",
  },
  text: `In 476 CE, the military leader Odoacer removed the young emperor Romulus Augustulus from power in Italy. This time, the army did something unusual. It left the western throne empty. By then, the court had already lost control of much of the territory it claimed to govern.

## The cost of losing a province

Roman power depended on a cycle. Officials collected taxes, the government paid soldiers, and soldiers helped the government hold the territory where it collected taxes. When a province fell out of imperial control, the government lost both territory and part of the means to recover it.

Consider Carthage, in present-day Tunisia. In 439 the Vandals captured the city, a major port in a wealthy agricultural region. The western court could still claim North Africa on a map. Collecting revenue there or directing shipments across the Mediterranean was another matter. An expedition to regain the region would itself require ships, troops, and money.

## Who controlled the army?

An emperor could face rivals inside the empire while trying to defend its borders. A commander who marched his troops against a competing claimant drew those soldiers away from other duties. Repeated changes of ruler also made long agreements with neighboring groups harder to sustain.

Labels like “invaders” can obscure how often the same people had served Rome. Different groups of Goths fought Roman armies, negotiated settlement inside Roman territory, and supplied troops to Roman commanders. Their relationship to the imperial court changed over time. In 410 a Gothic army under Alaric sacked Rome. Western emperors continued to rule for decades afterward.

## What survived 476?

People in Italy still used Roman law and worked in Roman administrative offices under new rulers. In Constantinople, an emperor still governed the eastern provinces. The eastern state, which historians often call the Byzantine Empire, survived until the Ottoman capture of Constantinople in 1453.

So the date you choose depends on the question. For the disappearance of the western imperial office in Italy, 476 is useful. To explain why a farmer in North Africa stopped paying taxes to the western emperor, you need to start earlier and look much farther south.`
},
{
  id: "fiber", topic: "Technology",
  title: "How Do Fiber-Optic Cables Carry Data?",
  summary: "Follow a signal from a transmitter through a strand of glass and back into an electrical circuit.",
  alt: "Points of light at the ends of a bundle of optical fibers",
  credit: "BigRiz", license: "3.0",
  sources: {
    "Fiber Optic Association • Optical fiber": "https://www.thefoa.org/tech/ref/basic/fiber.html",
    "Fiber Optic Association • Fiber optic data links": "https://www.thefoa.org/tech/ref/basic/nets.html",
  },
  text: `An optical link has three basic parts. A transmitter turns an electrical signal into changes in light. A glass fiber guides that light. A receiver measures the changes and produces an electrical signal that other equipment can read.

## Put a message into light

Imagine sending the number five as three binary digits, 101. Agree on three equal time slots. In the first slot a laser shines brightly, in the second it dims, and in the third it shines brightly again. A receiver that knows when to sample the light can recover the digits.

This simple example uses two levels of brightness. Real links can use several levels or change other properties of the light. The timing matters in every case. Without a clock, a receiver might mistake two consecutive bright slots for one long flash.

## How glass guides light around a bend

A fiber has a central core surrounded by a layer called the cladding. The two glasses have slightly different refractive indices, a measure of how light travels through a material. The core has the higher index.

In a useful ray model, light traveling in the core strikes the boundary at a shallow angle to the surface. Under the right conditions it reflects entirely back into the core. This is total internal reflection. A sharp bend can let some light escape, which is one reason a cable has a minimum bend radius.

For the very narrow cores used in long-distance links, a wave model gives a better picture. A guided wave extends a little way into the cladding. That outer layer is part of the optical design.

## What limits the distance?

Some light gets absorbed or scattered along the way. Pulses can also spread out in time as they travel. Even if the receiver detects plenty of light, it may have trouble telling where one time slot ends and the next begins.

Engineers can amplify faint signals and compensate for spreading. They can also send several wavelengths through one strand at once. At the far end, filters separate those channels so several independent streams of data can share the same glass.`
},
{
  id: "electoral-college", topic: "Politics",
  title: "How Does the Electoral College Work?",
  summary: "A state’s popular vote determines which electors meet in December. Here’s how their votes add up.",
  alt: "The east front of the United States Capitol under a bright blue sky",
  credit: "Martin Falbisoner", license: "3.0",
  sources: {
    "National Archives • Distribution of electoral votes": "https://www.archives.gov/electoral-college/allocation",
    "National Archives • Electoral College questions": "https://www.archives.gov/electoral-college/faq",
  },
  text: `Each state gets one electoral vote for each of its seats in the U.S. House of Representatives, plus two for its senators. The District of Columbia gets three. Together they make 538. With all 538 electors appointed, a candidate needs 270 votes to win the presidency.

## What you choose in November

When you mark a presidential ticket, you help choose a group of people pledged to that ticket. These people are the electors. Each party generally picks its slate before the election, even if the ballot shows only the candidates for president and vice president.

In most states, the ticket with the most votes statewide wins the entire slate. Imagine a state with six representatives and two senators. A ticket that wins 51 percent in a two-way race there earns the same eight electoral votes it would earn with 80 percent.

That calculation explains how a candidate can win more votes nationwide and still lose. A large margin in one state adds to the national popular vote total. It brings no additional electors there to offset narrow losses elsewhere.

## Two states count by district

Maine and Nebraska award two electors to the statewide winner and one to the winner of each congressional district. In a state with two districts, a ticket that wins statewide and carries only one district would earn three electors. The other district would give the opposing ticket one.

## From electors to Congress

In December, electors meet in their respective states and the District of Columbia. They cast separate ballots for president and vice president. The certified results go to Congress, which counts the votes in a joint session.

If no presidential candidate receives a majority of the appointed electors’ votes, the House chooses from the top three presidential vote recipients. At this stage each state delegation has one vote, regardless of population. A candidate needs 26 states to win. The Senate handles a separate contingent election for vice president, choosing between the top two candidates for that office.`
},
{
  id: "great-wave", topic: "Culture",
  title: "A Closer Look at Hokusai’s Great Wave",
  summary: "The smallest mountain in the picture gives this famous Japanese print its sense of scale.",
  alt: "A curling blue wave over three boats, with Mount Fuji in the distance",
  credit: "Katsushika Hokusai",
  sources: {
    "The Met • Under the Wave off Kanagawa": "https://www.metmuseum.org/art/collection/search/45434",
    "The Met • Hokusai’s Great Wave": "https://www.metmuseum.org/essays/hokusai-great-wave",
  },
  text: `Start at the bottom of the print. Follow the long edge of a boat until you find the row of bent backs. Once you see the people, it becomes easier to judge the height of the wave. Now look through its curl. The pale triangle on the horizon is Mount Fuji.

## A mountain twice over

Katsushika Hokusai made this design around 1830–32 for a series called Thirty-six Views of Mount Fuji. The mountain that gives the series its name occupies a tiny patch of this sheet. A smaller wave in the foreground borrows its shape. Both have a blue slope capped with white.

Try covering the distant peak with a finger. The eye moves quickly around the big arc of water and back down to the boats. Uncover Fuji and there is a second place for the eye to rest. That small, steady shape makes the water seem especially unstable.

## The moment before impact

The tips of the foam break into little hooked shapes. Some point toward the boats, while detached flecks hang in the space above the mountain. You can follow the direction of the fall, but the crest has yet to come down. The print holds you in that interval.

Look at the boats again. Their long parallel lines carry the eye across the print. The curve of the large wave cuts across that path. Hokusai gives us two directions of travel on one flat sheet.

## Why there are many originals

This is a woodblock print. A carver translated the design into raised surfaces on wood, and a printer transferred ink to paper in a series of carefully aligned impressions. Different blocks carried different parts of the image. The rich blues include Prussian blue, a pigment imported into Japan.

A workshop could print many sheets from the same blocks. As the wood wore down, fine lines could break or soften. Ink and paper also varied. When two museums show slightly different versions, compare the outlines in the foam and the shading of the sky. You may be seeing evidence of how the sheets were made and how they aged.`
},
{
  id: "earthrise", topic: "Science",
  title: "The Story Behind Apollo 8’s Earthrise",
  summary: "Why Earth appeared to climb above the Moon for three astronauts, even though it barely moves in the sky from the lunar surface.",
  alt: "A partly illuminated Earth suspended above the gray lunar horizon",
  credit: "William Anders, NASA",
  sources: {
    "NASA • Apollo 8’s iconic Earthrise": "https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/",
    "NASA • Reconstructing the view from Apollo 8": "https://svs.gsfc.nasa.gov/10951/",
    "NASA • Tidal locking": "https://science.nasa.gov/moon/tidal-locking/",
  },
  text: `On December 24, 1968, William Anders photographed Earth above a strip of cratered terrain. The blue planet seems to be rising like the Moon at dusk. The key to that apparent motion was the speed of the photographer.

## A moving window

Anders, Frank Borman, and Jim Lovell were the first people to orbit the Moon. As Apollo 8 passed behind it, the Moon blocked their view of Earth. Coming around the other side brought Earth back into view. On their fourth orbit a roll of the spacecraft brought the scene into a window where the crew noticed it.

Anders first took a black-and-white photograph. The crew hurried to find color film. In the famous color exposure the oceans and white clouds stand out against the gray foreground. A few moments of orbital motion made the difference between a picture of Earth alone and a picture with a lunar horizon.

## What a person standing on the Moon would see

The Moon turns once on its axis in the time it takes to orbit Earth once. As a result, the same side generally faces us. Stand near the center of that side and Earth would hang almost overhead throughout a lunar day. Its illuminated fraction would change as sunlight arrived from different directions.

Near the edge of the visible side, small shifts in Earth’s apparent position can carry it above and below a local ridge. But the rapid rise Apollo 8 witnessed came from crossing thousands of kilometers of lunar terrain in orbit.

## Where is up?

Rotate the image a quarter turn so the Moon runs up the side. The rocks now look like a wall and Earth seems to be peeking around a corner. Both arrangements describe the same geometry. A familiar horizontal foreground invites us to imagine standing on that ground. The photograph owes much of its power to a viewpoint that a stationary observer there could hardly have shared.`
},
{
  id: "impressionism", topic: "Culture",
  title: "How to Recognize an Impressionist Painting",
  summary: "In a harbor full of blue and gray, a handful of orange strokes can make the water shimmer.",
  alt: "A small orange sun reflected in the water of Monet’s hazy harbor",
  credit: "Claude Monet, Impression, Sunrise",
  sources: {
    "The Met • Impressionism and modernity": "https://www.metmuseum.org/essays/impressionism-art-and-modernity",
  },
  text: `Look at the orange reflection in Claude Monet’s Impression, Sunrise. Up close it breaks into separate strokes of paint, each roughly horizontal. Step back and those marks join into a vertical path across the water. The eye supplies the movement between them.

## Look for a particular moment

A harbor has permanent features such as cranes, quays, and buildings. Monet lets many of those structures fade into a haze. The strongest contrast belongs to something that could change in a few minutes, the relation between a warm disk of sunlight and the cool air around it.

Many Impressionists explored what a place looked like under particular conditions. A shadow on a white surface might contain blue reflected from the sky. Looking closely at a patch of snow can be more revealing than looking for a painter’s signature.

## Look at the edges

Trace the silhouette of the closest boat. Its dark shape is easy to pick out. Farther back, the boundaries between ships and water are uncertain. Painters could vary the length, thickness, and direction of a mark to suggest differences in distance or texture. A blurred outline in one place can make a nearby sharp stroke seem surprisingly solid.

## Look beyond landscapes

In 1874 a group of artists organized an independent exhibition in Paris. Monet showed the harbor painting there, and a critic used its title to mock the exhibitors. The name stuck, even though the artists worked in different ways.

Edgar Degas painted dancers rehearsing. Mary Cassatt depicted people looking at other people in theaters. Cropped figures, off-center arrangements, and views of ordinary modern life can be useful clues even when a picture contains no outdoor light at all.

One loose brushstroke cannot identify a movement. Put the visual evidence alongside the date, the artist, and the places where the work was shown. That combination helps distinguish a member of the original circle from a later painter who admired the same effects.`
},
{
  id: "internet", topic: "Technology",
  title: "Who Invented the Internet?",
  summary: "Three different problems gave us packet switching, a network of networks, and the World Wide Web.",
  alt: "The NeXT computer used as the first web server at CERN",
  credit: "Coolcaesar", license: "3.0",
  sources: {
    "Internet Society • A brief history of the Internet": "https://www.internetsociety.org/internet/history-internet/brief-history-internet/",
    "CERN • The birth of the Web": "https://home.cern/science/computing/the-birth-of-the-web",
  },
  text: `Vint Cerf and Bob Kahn designed a way for separate computer networks to exchange data. That achievement earns them a central place in the history of the Internet. To see what they contributed, it helps to look at the problems on either side of their work.

## How can many computers share a line?

Someone typing at a terminal sends short bursts of data with long pauses in between. Reserving an entire connection for that person leaves it idle much of the time. Split messages into small packets and the network can use the gaps to carry other people’s packets.

In the 1960s, Paul Baran in the United States and Donald Davies in Britain independently explored versions of this approach. The U.S. research network ARPANET connected its first computers in 1969. Researchers could now investigate how packet switching worked across distant sites.

## How can different networks cooperate?

A radio network and a wired network can have different rules for moving a packet. Cerf and Kahn worked on a design that let each keep its own internal methods. Computers at the boundaries would pass data between the networks using a common set of conventions.

Two important roles eventually became separate protocols. IP handles addressing and the movement of packets across networks. TCP can put received data in order and arrange for missing pieces to be sent again. ARPANET’s switch to TCP/IP on January 1, 1983, gave the emerging Internet a shared foundation.

## Where the Web fits

People were already sending email across networks when Tim Berners-Lee proposed a linked information system at CERN in 1989. His team’s early Web combined addresses, a way to request resources, and documents containing links.

That distinction is visible on your phone. A browser can retrieve a page and a mail app can retrieve messages through the same Wi-Fi connection. The applications have different rules for making requests. The underlying networks can carry both.`
},
{
  id: "printing", topic: "History",
  title: "How Movable Type Changed the Cost of a Book",
  summary: "A printer’s biggest investment came before the first page rolled off the press. Each extra copy changed the arithmetic.",
  alt: "An engraving of printers preparing type and working a hand press",
  credit: "Daniel Chodowiecki",
  sources: {
    "Library of Congress • The Gutenberg Bible": "https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html",
    "Library of Congress • Jikji and Gutenberg": "https://blogs.loc.gov/preservation/2023/05/jikji-gutenberg/",
  },
  text: `Consider a page with a thousand characters. A scribe making ten copies must write those characters ten times. A printer can arrange them once, ink the raised surfaces, and press ten sheets against the same arrangement. The first sheet takes a great deal of work. The tenth is comparatively quick.

## The advantage of separate letters

A carved woodblock can also produce many copies of one page. With movable type, each raised letter is a separate piece. A compositor can lift out a misplaced letter, replace it, and print a corrected proof. When the run is complete, the letters return to their cases for use on another page.

Printing with movable type had a long history in East Asia before Johannes Gutenberg’s workshop in Mainz. The surviving volume of the Korean Buddhist work Jikji was printed using metal type in 1377. Gutenberg’s Bible appeared in Europe in the 1450s.

## When does a press pay off?

Imagine a job that takes 20 hours to set up and another hour per copy to print and finish. A single copy costs 21 hours of work. Ten copies cost 30 hours in total, averaging three hours each. At 100 copies the average falls to 1.2 hours. Those numbers are illustrative, but the pattern explains why finding enough buyers mattered.

Printers still had to buy paper, pay workers, and store or ship finished sheets. A large edition could lower the average cost while leaving an expensive pile of unsold inventory. Booksellers and distribution routes mattered to the success of a workshop.

## A printed book could still be unique

Look at two surviving Gutenberg Bibles. You may find the same lines of black text surrounded by very different colored initials and decoration. Craftspeople added much of that work by hand after printing. Owners could also choose bindings. A shared arrangement of type could produce books that looked quite different on the shelf.`
},
{
  id: "congress", topic: "Politics",
  title: "How a Bill Becomes a Federal Law",
  summary: "Follow a proposal through two chambers of Congress and see what happens when the president leaves it unsigned.",
  alt: "A gathering in the U.S. Senate chamber",
  credit: "U.S. Senate",
  sources: {
    "U.S. Senate • Laws and acts": "https://www.senate.gov/pagelayout/legislative/one_item_and_teasers/Laws_and_Acts_page.htm",
    "National Archives • Constitution transcript, Article I, Section 7": "https://www.archives.gov/founding-docs/constitution-transcript",
  },
  text: `A federal bill must pass the House and Senate in identical language before it goes to the president. The word “identical” is easy to overlook. It explains why a proposal can win votes in both chambers and still be a long way from becoming law.

## From an idea to a vote

Suppose a representative introduces a bill to create a national trail. A committee with responsibility for the subject can hold hearings, consider changes, and vote on whether to send the measure forward. Many bills stop here. Introducing a proposal gives it a place in the congressional record without guaranteeing a floor vote.

If the House passes the bill, the Senate can take it up. Imagine the Senate changes the route to include an extra county. Now both chambers support a trail, but they have approved different maps.

## Getting the words to match

The House could agree to the Senate’s change. Alternatively, the chambers could exchange amendments or appoint a conference committee to work out a compromise. If negotiators choose a third route, both chambers must approve that text. Only then can the final copy go to the president.

## The ten-day clock

The president can sign the bill into law or return it with objections. After a veto, Congress can still enact the bill if each chamber votes by a two-thirds majority to override.

There is a third possibility. The president takes no action. Count ten days after presentation, leaving out Sundays. If Congress remains able to receive a returned bill, the measure becomes law without a signature at the end of that period. If an adjournment prevents its return, the bill fails. That outcome is called a pocket veto.

When reading a headline about a bill that “passed,” check which chamber acted, whether it changed the text, and whether the measure has gone to the president. Each answer tells you something different about how far the proposal has traveled.`
},
{
  id: "moon", topic: "Science",
  title: "Why Do We Always See the Same Side of the Moon?",
  summary: "A simple experiment with a chair shows how the Moon can spin and still keep the same face toward Earth.",
  alt: "The bright disk of the full Moon with dark volcanic plains",
  credit: "Achituv", license: "4.0",
  sources: {
    "NASA • Tidal locking": "https://science.nasa.gov/moon/tidal-locking/",
    "NASA • Moon wobble": "https://science.nasa.gov/svs/moon-wobble/",
    "NASA • Moon phases": "https://science.nasa.gov/moon/moon-phases/",
  },
  text: `The Moon turns once on its axis during each trip around Earth. Those two motions take about 27.3 days apiece. Astronomers call this match synchronous rotation. The easiest way to see why it works is to try it yourself.

## Walk around a chair

Put a chair in the middle of a room. Face the chair and walk sideways in a circle around it, keeping your chest pointed toward the seat. Halfway around, you face the wall that was behind you when you started. By the time you get back, you have turned a full circle.

Now make the trip again while facing the same wall throughout. An observer in the chair sees your front, your side, your back, and your other side in succession. This second trip shows what Earth would see if the Moon had no spin.

## How the two motions came to match

Earth pulls more strongly on the near side of the Moon than on the far side. That difference stretches the Moon slightly. When the young Moon spun faster, the distortion could move out of alignment with Earth. Earth’s pull on the displaced bulge exerted a twisting force that slowed the spin. Internal friction dissipated energy as heat. Over a long time, the Moon settled into its present rhythm.

## Why “the same side” is approximate

The Moon’s orbit is elliptical, so its speed along the orbit varies. Its spin is much steadier. Sometimes we see a little around the eastern edge, sometimes around the western one. The tilt of the Moon also lets us peek over the poles. Together these apparent rocking motions, called libration, let us see about 59 percent of the surface over time.

The far side gets sunlight, too. At new moon, when the near side looks dark to us, the Sun shines on the half facing away from Earth. The direction to the Sun determines which part is lit. The direction to Earth determines which part we see.`
},
{
  id: "emancipation", topic: "History",
  title: "Whom Did the Emancipation Proclamation Free?",
  summary: "Read the geographic exceptions in Lincoln’s order to understand what it changed on January 1, 1863.",
  alt: "A family riding on horseback in Eastman Johnson’s A Ride for Liberty",
  credit: "Eastman Johnson, A Ride for Liberty",
  sources: {
    "National Archives • The Emancipation Proclamation": "https://www.archives.gov/milestone-documents/emancipation-proclamation",
    "National Archives • The Thirteenth Amendment": "https://www.archives.gov/milestone-documents/13th-amendment",
  },
  text: `The Emancipation Proclamation declared enslaved people free in the parts of the Confederacy that Abraham Lincoln identified as still in rebellion on January 1, 1863. It left slavery in place in the loyal slaveholding states and in several specifically exempted areas of the South.

## Why geography mattered

Lincoln issued the order as commander in chief during the Civil War. He grounded it in the military effort to defeat the rebellion. The text therefore draws a map. It names states, then singles out places where the order did not apply.

Compare two people enslaved in Kentucky and Mississippi. Kentucky remained in the Union, so the order did not cover the person in Kentucky. Mississippi appeared on Lincoln’s list. The order declared the person there free, even in a place where Confederate authorities still controlled daily life.

## A declaration and its enforcement

That difference between a legal declaration and the ability to exercise freedom mattered enormously. Enslaved people had already been leaving plantations, seeking safety behind Union lines, and forcing Union commanders to confront the question of their status. The proclamation committed the federal government and its armed forces to recognizing and maintaining freedom in the designated areas.

As Union forces advanced, more people could act on the order. The proclamation also expressly authorized the recruitment of Black men into the armed services. Men who had been enslaved could join the military effort that extended freedom to others.

## What changed in 1865?

A wartime order with geographic exceptions left a national question unresolved. The Thirteenth Amendment, ratified in December 1865, abolished slavery and involuntary servitude throughout the United States and places under its jurisdiction, with an exception for punishment after conviction of a crime.

When tracing a particular family’s history, start with location and date. Read the proclamation’s exceptions, then look for evidence of local military control and state abolition measures. A single national date rarely captures when an individual could first live freely.`
},
{
  id: "web", topic: "Technology",
  title: "The Web and the Internet, Explained",
  summary: "Opening a link involves an address, a request, and a network that can carry many kinds of traffic.",
  alt: "Rows of servers in a Wikimedia data center",
  credit: "Victor Grigas", license: "3.0",
  sources: {
    "CERN • The birth of the Web": "https://home.cern/science/computing/the-birth-of-the-web",
    "MDN • How the web works": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
  },
  text: `The Internet connects networks so devices can exchange data. The World Wide Web is a system of linked resources that we usually access through a browser. A single trip from a search result to a photograph shows where the work of one ends and the other begins.

## Read the address

Take the address https://uncomanor.com/articles/moon/. The first part tells the browser to use HTTPS. The middle part, uncomanor.com, names the host. The path at the end identifies a resource on that host. Another article can have the same host and a different path.

To reach the host, the browser usually needs a numerical IP address. A lookup through the Domain Name System can supply one. The browser or operating system may already have a recent answer stored.

## Follow the request

The browser establishes a connection and requests the page. The networks along the way move packets toward their destination. Routers can forward those packets without knowing whether the article is about the Moon or a painting.

A web server sends back a response. It includes a status code and, for a successful page request, usually an HTML document. As the browser reads the document, it can discover references to a stylesheet, images, and fonts. Each can produce another request. The headline may appear while the photograph is still arriving.

## Change the application

Open a dedicated mail program that retrieves messages using IMAP. The computer may use the same cable, router, and Internet provider as before. Now the application is asking a mail server for messages through a different set of rules.

Open webmail in a browser and the layers overlap again. The browser uses web requests to talk to the webmail service. Behind the scenes, that service works with mail systems. Calling something an “Internet service” tells you how it is connected. Calling it a “website” tells you something more specific about how a reader reaches it.`
},
{
  id: "checks-and-balances", topic: "Politics",
  title: "How Checks and Balances Work in Practice",
  summary: "A judicial vacancy shows why dividing government into branches and sharing a decision can happen at the same time.",
  alt: "Howard Chandler Christy’s painting of the signing of the U.S. Constitution",
  credit: "Howard Chandler Christy",
  sources: {
    "National Archives • What the Constitution says": "https://www.archives.gov/founding-docs/constitution/what-does-it-say",
    "U.S. Senate • Judicial nominations": "https://www.senate.gov/about/powers-procedures/nominations/judicial-nominations-overview.htm",
    "National Archives • Constitution transcript": "https://www.archives.gov/founding-docs/constitution-transcript",
  },
  text: `Separation of powers assigns different jobs to different branches of government. Checks and balances give one branch a way to limit or influence what another does. A single decision can illustrate both ideas.

## Filling a judicial vacancy

Suppose a seat opens on a federal court of appeals. The president chooses a nominee. The Senate can consider the nomination, vote to confirm or reject it, or leave it without a final vote. Through the ordinary appointments process, the president needs Senate consent before appointing that person.

Notice the division of labor. Senators cannot substitute their own candidate in a confirmation vote. If they reject the nominee, choosing another name still falls to the president. Each participant controls a different step.

Once appointed, judges on these courts hold office during good behavior. They do not return to the president for a new appointment every time the White House changes hands. The arrangement gives elected officials a role in selecting judges while protecting judges from some forms of political pressure afterward.

## Comparing a veto

A bill also travels between branches. Congress votes first. The president may return the bill with objections. Congress then has the opportunity to override the veto by a two-thirds vote in each chamber.

Here the initial decision belongs to Congress, and the president’s objection raises the threshold for passage. In the nomination example, the Senate’s rejection ends that attempt. Different checks have different consequences.

## Three questions to ask

When a dispute arises, identify who can start the process. Then ask whose agreement is required. Finally, ask what happens if one participant does nothing.

For a nomination, the absence of a Senate vote can prevent confirmation. For a bill presented to the president, inaction can allow it to become law if the constitutional time limit expires and Congress can receive a veto. The details of the procedure often explain the outcome better than a general diagram of three equal branches.`
},
{
  id: "sonnet", topic: "Culture",
  title: "What Makes a Poem a Sonnet?",
  summary: "Fourteen lines give you a first clue. The turn in a poem’s argument can tell you much more.",
  alt: "Two figures reading together in William Mulready’s The Sonnet",
  credit: "William Mulready, The Sonnet",
  sources: {
    "Poetry Foundation • Learning the sonnet": "https://www.poetryfoundation.org/articles/70051/learning-the-sonnet",
    "Poetry Foundation • Volta": "https://www.poetryfoundation.org/education/glossary/volta",
  },
  text: `A traditional sonnet has fourteen lines and an organized pattern of rhyme. Many English sonnets use iambic pentameter, a rhythm of five beats in which a lighter syllable tends to come before a stronger one. Read a sonnet aloud and listen for a second pattern, the point where the speaker changes direction.

## Eight lines and six

An Italian, or Petrarchan, sonnet often begins with eight lines called an octave. The rhyme scheme commonly runs ABBA ABBA. Each letter represents an end sound. The first line rhymes with the fourth, and the middle two rhyme with one another.

The last six lines form a sestet. They introduce a new set of rhymes, perhaps CDE CDE. At the boundary, a description may become a question, or a speaker who has been complaining may suddenly offer a defense. That change of direction is the volta, an Italian word for “turn.”

## Three groups and a pair

The English form associated with Shakespeare commonly runs ABAB CDCD EFEF GG. There are three groups of four lines and a final rhyming pair. A writer can use each group to test a different image and let the couplet deliver a surprising conclusion.

Imagine a poem about an empty house. The first four lines describe a silent kitchen. The next four describe a dusty staircase. Four more linger over a bare bedroom. Then the speaker reveals in the last two lines that the family has just moved into a better home. The details stay the same, but their emotional meaning changes.

## How to mark up a sonnet

Write a letter beside each end rhyme. Then draw a line wherever the speaker shifts tense, addresses someone new, or revises an earlier claim. Compare the two patterns. If the thought changes before the rhyme does, the tension between them may be the most interesting feature of the poem.

Modern poets sometimes loosen the meter, drop rhyme, or stretch the line count. Recognizing the older patterns helps you hear what a poet has chosen to keep.`
},
];

export const articles = entries.map(entry => ({
  ...entry,
  imageSource: credits[entry.id],
  path: `/articles/${entry.id}/`,
  minutes: Math.ceil(entry.text.split(/\s+/).length / 200),
  blocks: entry.text.split("\n\n"),
}));
export type Article = typeof articles[number];
