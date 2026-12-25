import credits from "./credits.json";

export const subjects = {
  Science: "Explore the seasons, tides, eclipses, and the night sky through everyday observations and the science behind them.",
  History: "Explore history through the Rosetta Stone, the fall of Rome, the opening of the Berlin Wall, and other turning points.",
  Technology: "Find out how GPS locates a phone, how a browser finds a website, and how light carries data through glass.",
  Politics: "Explore U.S. government, from the census and congressional representation to presidential elections and constitutional amendments.",
  Culture: "Look closely at paintings, prints, photographs, and poems to see how artists and writers shape what we notice.",
};

type Entry = {
  id: keyof typeof credits;
  topic: keyof typeof subjects;
  title: string;
  summary: string;
  published: string;
  alt: string;
  credit: string;
  license?: "3.0" | "4.0";
  sources: Record<string,string>;
  text: string;
};

const entries: Entry[] = [
{
  id: "seasons",
  topic: "Science",
  published: "2026-12-25",
  title: "Why Do We Have Seasons?",
  summary: "A short winter day and a long noon shadow tell the same story about the tilt of Earth’s axis.",
  alt: "Trees in autumn color beside a pond in Dülmen, Germany",
  credit: "Dietmar Rabich, color balance by Sting",
  license: "4.0",
  sources: {
    "NASA Space Place • What causes the seasons?": "https://spaceplace.nasa.gov/seasons/en/",
    "NASA Earth Observatory • An EPIC view of the seasons": "https://science.nasa.gov/earth/earth-observatory/an-epic-view-of-the-seasons/"
  },
  text: `Earth has seasons because its axis leans about 23.5 degrees away from a line perpendicular to the plane of its orbit. As Earth travels around the Sun, that lean changes both how long the Sun stays above the horizon and how directly its light strikes the ground.

## A puzzle for January

Earth comes closest to the Sun in early January. In Pennsylvania, the days are short and the ground may be frozen. At the same time, people in southern Argentina are enjoying long summer evenings. Both places share essentially the same distance from the Sun. How can one be warming while the other is cooling?

Picture a globe with a pencil through its poles. Keep the northern tip pointing toward the same distant wall as you carry the globe around a lamp. Halfway around the lamp, the tip that leaned toward the light now leans away from it. Earth’s axis keeps much the same direction in space over the course of a year.

## Two effects of the same tilt

In June, a town in the northern United States spends more of each rotation on the sunlit side of Earth. The Sun rises earlier and sets later than it does in December. There are more hours in which sunlight can warm the ground.

There is also a change at noon. Shine a flashlight straight down onto a sheet of paper. Now tilt the beam. The patch of light stretches into an oval. Roughly the same amount of light has to cover a larger area, so each square centimeter receives less. Winter sunlight arrives at a shallower angle and spreads out in much the same way.

## Measure a season with a shadow

Choose a vertical post on level ground. Once a month, record its shortest shadow around midday. In Lancaster, Pennsylvania, a one-meter post casts a shadow roughly 30 centimeters long at solar noon near the June solstice. Near the December solstice, its shadow stretches to about two meters.

The post gives you a record of the Sun’s height even during an unusually warm winter week. Weather changes from day to day. The rise and fall of that noon shadow follows the geometry of the entire year.`
},
{
  id: "rosetta-stone",
  topic: "History",
  published: "2026-12-25",
  title: "How Did Scholars Read the Rosetta Stone?",
  summary: "One royal name helped scholars connect Greek letters with Egyptian signs. Other inscriptions put their ideas to the test.",
  alt: "The broken top and three bands of writing on the Rosetta Stone",
  credit: "Hans Hillewaert",
  license: "4.0",
  sources: {
    "British Museum • The Rosetta Stone": "https://www.britishmuseum.org/collection/object/Y_EA24",
    "British Museum • Hieroglyphs, unlocking ancient Egypt (PDF)": "https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum.pdf#page=28"
  },
  text: `The Rosetta Stone gave scholars a rare advantage. They could read one version of a decree and use it to ask specific questions about two unfamiliar scripts. One of the most productive questions was where to find the king’s name.

## Count the languages carefully

In 196 BCE a council of priests issued a decree honoring Ptolemy V. The surviving stone carries the decree in three scripts. At the top are Egyptian hieroglyphs. The middle section uses Demotic, a more cursive Egyptian script. At the bottom is ancient Greek.

That makes two languages and three ways of writing. Think of a notice printed in Greek and then twice in English, once by hand and once in type. The analogy has limits, since the Egyptian versions use different forms of the language, but it explains why identifying a script and understanding a language are separate jobs.

## Start with a name that repeats

The Greek text supplied a list of names, titles, and honors that might also appear in the Egyptian passages. In the hieroglyphs, oval frames called cartouches drew attention to royal names. Thomas Young linked a group of signs in a cartouche to Ptolemy and worked out sound values for several signs.

Suppose two names in a familiar alphabet share a few sounds. If you can identify both names in an unfamiliar script, you can predict which signs might recur. Other monuments supplied comparisons, including a cartouche identified as Cleopatra. A proposed reading could succeed in one name and fail in another.

## Beyond Greek rulers

An important question remained. Did Egyptian scribes use sound signs only when they had to spell a foreign name? Jean-François Champollion applied his knowledge of Coptic, a later form of Egyptian, to much older royal names. His breakthrough in 1822 helped show that sound was fundamental to the writing system.

Some signs could represent sounds, some whole words, and others could hint at the category of a word without being pronounced. That mixture explains why a simple substitution alphabet would have left much of the inscription unreadable.`
},
{
  id: "gps",
  topic: "Technology",
  published: "2026-12-25",
  title: "How Does GPS Know Where You Are?",
  summary: "A tiny error in a clock can put a location hundreds of meters off course. A fourth satellite helps a receiver correct it.",
  alt: "Illustration of a GPS III satellite above Earth",
  credit: "U.S. Air Force",
  sources: {
    "NASA Space Place • How does GPS work?": "https://spaceplace.nasa.gov/gps/en/",
    "GPS.gov • Timing and navigation (PDF)": "https://www.gps.gov/sites/default/files/2025-08/Educational_Poster.pdf#page=1",
    "GPS.gov • Accuracy": "https://www.gps.gov/gps-accuracy"
  },
  text: `A GPS receiver estimates how far it is from satellites whose positions it can calculate. It then finds the location that best fits those distances. The satellites broadcast timing and orbit information continuously. They can do their job without learning who is listening.

## Turning a delay into a distance

A radio signal travels at about 300,000 kilometers per second in a vacuum. Suppose a signal spends 0.07 seconds traveling to a receiver. Multiply the speed by the travel time and you get about 21,000 kilometers.

That seems straightforward until you ask which clock measured the delay. The transmission time came from a satellite. The arrival time came from a receiver with a much cheaper clock. If the two disagree by just one millionth of a second, the apparent distance shifts by about 300 meters.

## What the fourth satellite contributes

Imagine someone tells you that you are exactly five kilometers from a lighthouse. On a flat map, you could be anywhere on a circle. A distance from a second lighthouse narrows the possibilities to at most two points. A third measurement can settle which point is yours.

GPS works in three dimensions, so the distance surfaces are spheres. The receiver also has to solve for its clock error. The same clock affects all the measurements taken at a given moment. Four satellites in a suitable arrangement provide enough information to estimate three position coordinates and that shared time offset.

A receiver with more satellites can compare extra measurements. Satellites spread across the sky generally give stronger clues about location than a cluster in one direction.

## Why the dot wanders downtown

Tall buildings block some signals and reflect others. A signal that reaches your phone after bouncing off an office tower has traveled farther than the direct path. A receiver can mistake the extra travel time for extra distance.

That is one reason a blue dot can drift to the other side of a street while you stand still. There is another possibility if the dot consistently misses the same doorway. The coordinates may be reasonable and the building outline on the map may be misplaced.`
},
{
  id: "senate",
  topic: "Politics",
  published: "2026-12-25",
  title: "Why Does Each State Have Two Senators?",
  summary: "A dispute in Philadelphia in 1787 gave the House and Senate different ways to represent the same country.",
  alt: "Ralph Earl’s portrait of Connecticut delegate Roger Sherman",
  credit: "Ralph Earl",
  sources: {
    "U.S. Senate • Equal state representation": "https://www.senate.gov/about/origins-foundations/senate-and-constitution/equal-state-representation.htm",
    "U.S. Senate • The Great Compromise": "https://www.senate.gov/about/origins-foundations/senate-and-constitution/great-compromise.htm",
    "National Archives • The Seventeenth Amendment": "https://www.archives.gov/milestone-documents/17th-amendment"
  },
  text: `Each state has two senators because the Constitution gives every state an equal delegation in one chamber of Congress. Population determines how many seats a state gets in the other chamber, the House of Representatives. These two rules grew out of a fight over who could be outvoted.

## Two ways to count a majority

Imagine a union of three states with populations of one million, one million, and eight million. If a ten-seat assembly divided seats exactly by population, the largest state would have eight seats. Its delegation could carry a vote on its own if all eight members agreed.

Give each state an equal vote and the two smaller states could prevail together, even though only a fifth of the population lives there. Each arrangement gives someone a reason to fear being permanently outvoted.

## What the delegates settled

At the Constitutional Convention, the Virginia Plan proposed representation related to state size in both chambers. Small-state delegates defended the equal standing of states under the Articles of Confederation. Connecticut delegates Roger Sherman and Oliver Ellsworth helped develop a compromise. In July 1787 the convention agreed to a population-based House and equal representation in the Senate.

Equality settled how states would compare with one another. The size of a delegation was a separate choice. The Constitution specified two members per state, each with an individual vote. That distinction matters when senators from the same state disagree. They can vote on opposite sides of a bill, and both votes count.

## What changed when voters took over

Originally, state legislatures selected senators. The Seventeenth Amendment, ratified in 1913, shifted the choice to voters in each state. It retained two seats and six-year terms.

Return to the three-state example. Under a two-chamber system, a proposal that passes the population-based assembly can still fail in the chamber with equal delegations. A coalition of smaller states faces the same obstacle in reverse. A federal bill has to win approval under both counting rules.`
},
{
  id: "perspective",
  topic: "Culture",
  published: "2026-12-25",
  title: "How Artists Create Depth on a Flat Surface",
  summary: "Trace the architecture in Raphael’s School of Athens to find the point where the painted room appears to recede.",
  alt: "Philosophers gathered beneath the vaulted arches of Raphael’s School of Athens",
  credit: "Raphael, The School of Athens",
  sources: {
    "Smarthistory • The School of Athens": "https://smarthistory.org/raphael-school-of-athens/",
    "Smarthistory • How one-point linear perspective works": "https://smarthistory.org/how-one-point-linear-perspective-works"
  },
  text: `Look at the people at the top of the steps in Raphael’s School of Athens. Two men stand in the center, framed by arch after arch. Even if you have never heard of Plato or Aristotle, the architecture tells you where to look. Its lines lead toward a point between them.

## Find the edges that run away from you

Hold a straightedge against the image. Start with a straight molding high on the left wall that appears to run into the distance. Extend it toward the center. Now try its counterpart on the right. The two paths meet close to the central figures.

In the imaginary building those edges run parallel. In the picture the gap between them narrows with distance. The point where their projected lines meet is a vanishing point. In one-point perspective, a whole family of edges running directly away from the viewer shares one such point.

The curved tops of the arches make tempting guides, but they change direction as they rise. The horizontal front edges of the stairs are also poor guides. They run across our view. Choosing which lines to follow is the most important part of the exercise.

## Locate the viewer

Draw a horizontal line through the vanishing point. For a level view of this room, that line marks the height of the imagined viewer’s eyes. It can be useful even in a painting with no visible outdoor horizon.

Try sketching a box below that line. Connect the corners of its front face toward the vanishing point to draw the sides. You can see the top of the box. Place the box above the line and you see its underside instead.

## What happens if you cover the architecture?

Hide the upper half of the fresco. The people still occupy different depths. One shoulder hides part of another figure. Bodies in the foreground are larger than many on the landing. A seated figure interrupts the long edge of a step.

These overlaps and changes of scale work independently of the straight lines. Raphael uses several clues to build a convincing room, then places two philosophers where the geometry draws your attention.`
},
{
  id: "tides",
  topic: "Science",
  published: "2026-12-25",
  title: "Why Are Some High Tides Higher Than Others?",
  summary: "The Moon’s phase helps predict how far the water will rise and fall. The shape of a harbor helps explain the local result.",
  alt: "Boats resting on the exposed seabed at Gorey Harbour in Jersey",
  credit: "FoxyOrange",
  license: "3.0",
  sources: {
    "NOAA • Spring and neap tides": "https://oceanservice.noaa.gov/facts/springtide.html",
    "NOAA • Types and causes of tidal cycles": "https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html",
    "NOAA • How frequently do tides occur?": "https://oceanservice.noaa.gov/facts/tidefrequency.html"
  },
  text: `A tide table can give two very different heights for high water at the same pier on the same day. Come back a week later and the whole range may have shrunk. To make sense of the numbers, separate three questions. How far does the water move vertically? How often does it turn? What does the local shoreline do to the incoming tide?

## Read the range first

Suppose a table lists a morning high of 4.8 meters and the following low at 0.9 meters. Both heights use the same local reference level. Subtract them to get a tidal range of 3.9 meters. A week later, a high of 3.7 and a low of 1.8 give a range of just 1.9 meters.

The change in the low matters as much as the change in the high. Someone studying when a mudflat emerges would learn relatively little by comparing only the highest water marks.

## Check the phase of the Moon

The Moon pulls a little more strongly on the side of Earth nearest to it than on the far side. These differences in gravitational pull help drive the tides. The Sun also produces a tidal effect.

Around new moon and full moon, the Earth, Moon, and Sun line up. Their tidal effects reinforce each other and the range tends to increase. These are spring tides, which happen in every season. Around the first and third quarters, the directions to the Moon and Sun make roughly a right angle. Their tidal effects partly offset each other. These smaller ranges are called neap tides.

## Why neighboring ports need different tables

Continents interrupt the motion of the oceans. Water travels through basins of different depths and enters bays of different shapes. Some basins respond especially strongly to a particular tidal rhythm, much as water in a bathtub can slosh higher when pushed at just the right interval.

Some coasts see two nearly equal highs in a lunar day. Others get two unequal highs or just one. Use the lunar phase to anticipate a broad pattern, then compare the actual predictions for each harbor. The same Moon can produce quite different days on two beaches.`
},
{
  id: "railroad",
  topic: "History",
  published: "2026-12-25",
  title: "Who Built the First U.S. Transcontinental Railroad?",
  summary: "A famous photograph shows two locomotives meeting in Utah. The years of labor behind that moment are harder to see.",
  alt: "Workers standing on and between two locomotives at Promontory Summit in 1869",
  credit: "Andrew J. Russell",
  sources: {
    "National Park Service • Golden Spike": "https://www.nps.gov/articles/getaway-gosp.htm",
    "National Park Service • Chinese labor and the iron road": "https://www.nps.gov/gosp/learn/historyculture/chinese-labor-and-the-iron-road.htm",
    "National Park Service • Indigenous people": "https://www.nps.gov/gosp/learn/historyculture/indigenous-people.htm"
  },
  text: `On May 10, 1869, a crowd gathered at Promontory Summit in Utah Territory to celebrate the joining of two railroads. The Central Pacific had built east from Sacramento, California. The Union Pacific had built west from Omaha, Nebraska. Their meeting connected the Pacific coast to the rail networks of the eastern United States.

## Before the track came the roadbed

The last spike made an excellent subject for a ceremony. Yet a crew could lay a rail only after someone had turned uneven land into a path that a train could climb. Surveyors located a route. Grading crews cut into hillsides and filled hollows. Other workers built bridges and opened tunnels.

A mile of finished track through open country and a mile through the Sierra Nevada look much the same on a small map. The map gives little hint of the difference in labor. In the mountains, crews worked through hard granite and faced heavy winter snow. Slow progress at a single tunnel could delay the line beyond it.

## Who did the work?

Thousands of Chinese workers formed the majority of the Central Pacific construction workforce. Many came from Guangdong in southern China. Their jobs included grading, tunneling, and laying track. In 1867 thousands went on strike over wages and working conditions. The action showed how much the company depended on workers who had little say in setting the terms of their employment.

Irish immigrants and veterans of the Civil War were among those who worked on the Union Pacific. Both railroads also depended on people supplying food, timber, tools, and draft animals to camps that moved as construction advanced.

## Whose land did the line cross?

The National Park Service identifies at least fifteen Native nations whose homelands the railroad crossed. Trains brought more settlers and commercial hunters into the West. Construction and settlement disrupted travel, hunting, and access to resources that communities already used.

Return to the photograph. It tells us a great deal about how railroad officials and workers marked the joining of the rails. To find out who made the journey possible and who bore its costs, we have to look far beyond that short stretch of track.`
},
{
  id: "dns",
  topic: "Technology",
  published: "2026-12-25",
  title: "What Happens When You Type a Domain Name?",
  summary: "A DNS lookup follows a chain of referrals. A saved answer can let your next visit skip most of the trip.",
  alt: "An operator looking at monitoring screens in a network operations center",
  credit: "Gsmith1of2",
  sources: {
    "Cloudflare • How DNS works": "https://www.cloudflare.com/learning/dns/what-is-dns/",
    "Cloudflare • Types of DNS servers": "https://www.cloudflare.com/learning/dns/what-is-a-dns-server/"
  },
  text: `Type uncomanor.com into a browser and it needs a way to reach a machine that can serve the site. The Domain Name System, or DNS, supplies records associated with the name. Among them are addresses that computers use to send traffic across the Internet.

## Start with the part on the right

Consider the address https://uncomanor.com/articles/moon/. The hostname is uncomanor.com. The part beginning with /articles/ is a path. It matters to the web server, but a DNS lookup for the page does not need it.

Your device usually asks a service called a recursive resolver to find an answer. If it already has a usable answer in memory, the work may end there. Imagine instead that its cache is empty.

The resolver starts by asking a root server where to find the servers responsible for .com. A .com server then points it toward the servers responsible for uncomanor.com. Those authoritative servers publish the domain’s records. Each level can direct the resolver to the next without keeping a copy of every address on the Internet.

## What comes back?

An A record contains an IPv4 address. An AAAA record contains an IPv6 address. A name can have several addresses, and a record called a CNAME can point to another name that needs its own lookup.

Think of a large site that serves readers from several regions. Two people who enter exactly the same name may receive different usable addresses. A single result from your laptop tells you what your resolver returned for that request.

## Why a move takes time

Suppose a resolver saves an address at noon with a time to live of 3,600 seconds. At 12:10 the site operator changes the address on the authoritative server. At 12:20 that resolver may still give out the old address. A different resolver making its first lookup at 12:20 can already have the new one.

Once the browser has an address, it still has to contact the server and ask for the page. A browser can therefore find a domain successfully and still get a message that a particular article is missing.`
},
{
  id: "census",
  topic: "Politics",
  published: "2026-12-25",
  title: "How the Census Divides 435 House Seats",
  summary: "An extra seat goes to the state with the highest priority value. A two-state example shows why the largest state doesn’t always win it.",
  alt: "The dome of the U.S. Capitol illuminated against a dark sky",
  credit: "Diliff",
  license: "3.0",
  sources: {
    "Census Bureau • Computing apportionment": "https://www.census.gov/topics/public-sector/congressional-apportionment/about/computing.html",
    "Census Bureau • Apportionment questions": "https://www.census.gov/topics/public-sector/congressional-apportionment/about/faqs.html"
  },
  text: `Every ten years the United States uses census population counts to divide the 435 voting seats in the House of Representatives among the states. This is called apportionment. Each state is guaranteed one seat. That leaves 385 seats to assign.

## What makes the next seat valuable?

Say a state with a million people has one representative. Give it a second and the average number of people per representative falls from one million to 500,000. Give the same extra seat to a state with ten million people and ten representatives. Its average falls from one million to about 909,000.

The two states started with the same average. One seat changed that average far more in the smaller state. Whole seats make it difficult to keep representation in perfect proportion.

## Try the Census Bureau’s calculation

The method of equal proportions gives each possible next seat a priority value. Multiply the state’s current number of seats by the number it would have after gaining one. Take the square root of that product. Divide the state’s apportionment population by the result.

Imagine State A has one million people and two seats. Its priority for a third seat is one million divided by the square root of six, or about 408,248.

State B has 1.3 million people and three seats. Its priority for a fourth is 1.3 million divided by the square root of twelve, or about 375,278. Between these two candidates, State A gets the seat. Its smaller population produced a higher priority because of how many seats it already had.

The Census Bureau can calculate a list of priority values for successive seats in each state, rank the values together, and take the highest 385. The last entry on that list determines which state receives seat number 435.

## When do district lines change?

The calculation ends with a number of seats for each state. A separate process called redistricting determines which voters live in each district. A state can keep the same number of representatives and still need a new map if its population has moved from one part of the state to another.`
},
{
  id: "daguerreotype",
  topic: "Culture",
  published: "2026-12-25",
  title: "Why Does This Early Photograph of Paris Look Empty?",
  summary: "A long exposure erased much of the traffic on the Boulevard du Temple. A figure near the curb stayed long enough to leave a trace.",
  alt: "Louis Daguerre’s view down the Boulevard du Temple in Paris",
  credit: "Louis Daguerre",
  sources: {
    "Library of Congress • Daguerreotypes": "https://www.loc.gov/rr/print/coll/589_daguerre.html",
    "Smarthistory • Daguerre’s Paris Boulevard": "https://smarthistory.org/daguerre-paris-boulevard"
  },
  text: `Near the lower left of Louis Daguerre’s view of the Boulevard du Temple, a small figure stands with one leg raised. The familiar explanation is that someone stopped to have a shoe polished. Look up the broad street and the puzzle becomes clear. Where is everybody else?

## What a camera records over time

Daguerre made this Paris street scene in the late 1830s. His process required a long exposure. The plate accumulated the effects of light over a span of minutes. The building across the street occupied the same place in the frame for that entire interval.

Imagine that a patch of pavement is visible for 299 seconds of a five-minute exposure. For one second a person walks across it. Almost all the light reaching that part of the plate comes from the pavement. The moving person contributes too little to form a clear silhouette. The five minutes here are an example, since the exact duration of the exposure is uncertain.

A shoe being polished provides an unusual opportunity. The customer has a reason to keep one foot still. Even if a head turns or a hand moves, parts of the body can remain in place long enough to register.

## An image on a mirror

A daguerreotype forms on a highly polished, silver-coated copper plate. Look at one from the wrong angle and you may see your own reflection. Change the angle and details emerge. Light scattered by the image and light reflected by the polished surface reach your eye differently.

The plate that went into the camera is itself the finished photograph. There is no separate negative from which to print a stack of identical pictures. Making a second version could involve photographing the first one.

## How much can we infer?

The picture gives strong evidence about the shape of roofs, the spacing of windows, and the route of the road. It gives poor evidence about the volume of traffic. The same physical process that preserved the architecture made movement hard to see.

That distinction matters whenever we read a photograph as a historical document. Before drawing a conclusion from an absence, ask how long the missing subject would have had to stand still.`
},
{
  id: "eclipse",
  topic: "Science",
  published: "2026-12-25",
  title: "Why Isn’t There a Solar Eclipse Every Month?",
  summary: "The Moon passes between Earth and the Sun at every new moon. Usually its shadow misses us entirely.",
  alt: "The Sun’s bright corona around the black disk of the Moon during a total solar eclipse",
  credit: "Luc Viatour",
  license: "3.0",
  sources: {
    "NASA • Types of solar eclipses": "https://science.nasa.gov/eclipses/types/",
    "NASA • Eclipse geometry": "https://science.nasa.gov/eclipses/geometry/"
  },
  text: `A solar eclipse needs a new moon and a second coincidence. The Moon has to be very close to the plane in which Earth travels around the Sun. Its orbit tilts about five degrees relative to that plane. Most months the Moon passes a little above or below the line we need for an eclipse.

## The view from the side

Place a coin flat on a table and imagine its rim is Earth’s path around the Sun. Now picture a much smaller hoop around a point on that rim. Tip the hoop a little so half of it sits above the tabletop and half below.

The hoop crosses the tabletop in two places. Astronomers call these crossings nodes. At one, the Moon is moving north through the plane. At the other, it is moving south.

As seen from Earth, both the Sun and Moon are roughly half a degree across. A five-degree tilt can therefore put many apparent Moon widths between their centers. A diagram drawn from directly above the table hides this separation.

## Why eclipses come in seasons

Roughly twice a year, the direction from Earth to the Sun lines up with the neighborhood of a node. For several weeks the geometry favors eclipses. A new moon during that window can cast a shadow on Earth. A full moon near the other node can pass through Earth’s shadow, producing a lunar eclipse.

That is why calendars sometimes show a lunar eclipse and a solar eclipse only about two weeks apart. They belong to different phases of the same favorable alignment.

## What decides whether the Sun disappears completely?

The Moon’s orbit is slightly elongated. When it is farther away, it can look too small to cover the Sun even when the centers line up perfectly. A bright ring remains around the Moon. This is an annular eclipse.

When the Moon looks large enough, observers inside the dark central part of its shadow experience totality. People a short distance outside that path see part of the Sun remain uncovered. The same alignment can produce very different views from neighboring towns.`
},
{
  id: "berlin-wall",
  topic: "History",
  published: "2026-12-25",
  title: "How the Berlin Wall Opened in One Night",
  summary: "On November 9, 1989, a televised announcement reached East Berliners before the guards had clear instructions.",
  alt: "People standing on the Berlin Wall in front of the Brandenburg Gate in 1989",
  credit: "Unknown photographer, reproduction by Lear 21",
  license: "3.0",
  sources: {
    "Chronicle of the Wall • November 1989": "https://www.chronik-der-mauer.de/en/chronicle/_year1989/_month11/?moc=1&month=11&opennid=182521&year=1989",
    "Berlin State Monuments Office • Bornholmer Straße": "https://www.berlin.de/landesdenkmalamt/denkmale/highlight-berliner-mauer/mauer-denkmale/bornholmer-strasse-649637.en.php"
  },
  text: `On the evening of November 9, 1989, people in East Berlin heard that they could travel west. Many went straight to a border crossing. The guards they met were still operating under rules that restricted travel. The gap between those two understandings of the evening lasted only hours.

## Why travel rules were changing

For months, East Germans had been leaving through other countries. Hungary’s opening of its border with Austria gave people a route west. Inside East Germany, growing demonstrations pressed the government for political change and the freedom to travel.

Officials worked on rules that would make it easier to leave through regular checkpoints. There was still supposed to be a process for getting documents. Then the question of timing came up at a televised press conference.

## What viewers heard

Günter Schabowski, a senior East German official, read from a note describing the new travel arrangements. Asked when the change would take effect, he indicated that it applied immediately. News reports quickly carried the announcement to a much wider audience.

Imagine hearing that report from an apartment a few streets from the border. Waiting for the next day’s newspaper meant risking a delay or a reversal. Walking down to the crossing offered a way to find out what the announcement meant. Thousands of people faced some version of that choice at once.

## The decision at Bornholmer Straße

People gathered at the checkpoint on Bornholmer Straße, where a bridge linked East and West Berlin. Guards sought instructions from superiors. Early efforts to reduce the pressure by letting some people through failed to disperse the crowd. Late that evening, the crossing opened to people in large numbers without the usual controls. Other checkpoints followed.

The expression “fall of the Wall” can make it sound as if the concrete came down first. Much of it was still standing the next morning. What had broken down was the system that kept people from crossing. Dismantling the barrier took longer, and German reunification came on October 3, 1990.`
},
{
  id: "web-cache",
  topic: "Technology",
  published: "2026-12-25",
  title: "Why Does a Website Still Show an Old Page?",
  summary: "A saved copy can survive a site update. Follow one page through a browser, a shared cache, and the original server.",
  alt: "Computer equipment and a monitor in a server rack",
  credit: "Jfreyre",
  license: "3.0",
  sources: {
    "MDN • HTTP caching": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
    "MDN • The 304 status code": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/304",
    "MDN • Cache-Control": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control"
  },
  text: `You correct a date on a website. Your phone shows the new date, while your laptop still shows the old one. Both devices may be following the instructions the website sent them. The clue is when each device last asked for the page.

## A ten-minute example

At 9:00 your laptop receives a page with the response header Cache-Control: max-age=600. The number is in seconds. Assuming the response was new when it arrived, the browser can generally reuse it for ten minutes without checking back.

At 9:03 you publish the correction. At 9:04 your phone visits for the first time and gets the new text. At 9:05 you follow a link to the page on your laptop. It can still use the earlier copy. An edit on a server has no direct way to change a file already sitting in a browser cache.

## What happens when time runs out?

A saved response may include an ETag, a label for a version of a resource. Once the copy needs checking, the browser can send that label back in an If-None-Match header.

If the label still matches, the server can reply with the status 304 Not Modified. That short answer tells the browser to reuse the content it already has. If the page has changed, the server can return a 200 response with the updated content and a new label.

The instruction no-cache sounds as though it would prohibit storage. In HTTP it allows a copy to be stored but requires validation before reuse. The separate instruction no-store tells a cache to refrain from storing the response.

## Why refreshing can give a mixed result

A shared cache between your browser and the original server can also hold a copy. An Age header can tell you how many seconds a response has already aged on the way to you. That time counts toward the freshness limit.

The page, its images, and its stylesheet also have separate addresses and can have separate lifetimes. If the corrected words appear inside an old layout, check which resource is stale. A fresh HTML response says very little about the age of the stylesheet it links to.`
},
{
  id: "amendments",
  topic: "Politics",
  published: "2026-12-25",
  title: "How Is the U.S. Constitution Amended?",
  summary: "Tennessee’s vote in 1920 shows how the number of states determines the threshold for changing the Constitution.",
  alt: "A pen laid across the document recording Tennessee’s ratification of the Nineteenth Amendment",
  credit: "National Archives",
  sources: {
    "National Archives • Constitutional amendment process": "https://www.archives.gov/federal-register/constitution",
    "National Archives • Article V": "https://www.archives.gov/federal-register/constitution/article-v.html",
    "National Archives • The Nineteenth Amendment": "https://www.archives.gov/milestone-documents/19th-amendment"
  },
  text: `To change the U.S. Constitution under Article V, an amendment must clear two stages. First someone with constitutional authority must propose the text. Then three-fourths of the states must ratify it. A proposal can clear the first stage by an overwhelming margin and still fall short at the second.

## Who can propose an amendment?

The route used for every amendment ratified so far begins in Congress. A proposed amendment needs a two-thirds vote in each chamber. The House and Senate must agree on the wording. The joint resolution goes to the states without requiring the president’s signature.

The other route starts with state legislatures. If two-thirds of them apply for a convention to propose amendments, Congress must call one. With 50 states, reaching two-thirds takes 34 legislatures. A convention could propose language. Its proposals would still have to win ratification.

## Who gets to say yes?

Congress chooses one of two methods for the states to consider a proposal. State legislatures can vote on it, or states can hold special ratifying conventions. The Twenty-first Amendment, which repealed national Prohibition, used state conventions.

Either way, a state counts once. A unanimous vote in a large state contributes the same one ratification as a narrow victory in a small one. With 50 states, three-fourths works out to 37.5. Since a state cannot supply half a ratification, the threshold is 38.

## Why Tennessee was number 36

When Congress proposed the Nineteenth Amendment in 1919, there were 48 states. Three-fourths of 48 is exactly 36. Tennessee provided the decisive thirty-sixth ratification on August 18, 1920. The amendment prohibited denying or abridging a citizen’s right to vote on account of sex.

The historical number is a useful check on the rule. If a textbook gives 38 as the number needed for an amendment today, that tells you the size of the Union assumed in its example. The fraction is the part that Article V fixes.`
},
{
  id: "haiku",
  topic: "Culture",
  published: "2026-12-25",
  title: "How to Read and Write a Haiku",
  summary: "Two ordinary observations can make a poem. Try changing a line break to hear how the relationship between them shifts.",
  alt: "Waterfall, trees, and brush writing in a landscape by Matsuo Bashō",
  credit: "Matsuo Bashō",
  sources: {
    "Poetry Foundation • Haiku and hokku": "https://www.poetryfoundation.org/education/glossary/haiku-or-hokku",
    "The Haiku Foundation • A short introduction": "https://thehaikufoundation.org/haiku-a-short-introduction-an-old-pond-comic-by-jessica-tremblay/"
  },
  text: `Try reading this short poem twice. On the second pass, pause after the first line.

first frost
the spare key leaves
a shape in the grass

The first line sets a season. The other two give us a small discovery. A key has been picked up, and its outline remains. The poem leaves room to wonder how long it lay there or who might need it.

## What happens at the pause?

A traditional Japanese haiku often uses a cutting word, or kireji, to mark a break or give a phrase particular force. In English, a line break, a dash, or a change of image can invite a similar pause. Readers get a moment to hold one observation in mind before encountering the next.

In the example, “first frost” could lead to a wide view of a field or a street. Instead the eye moves close enough to see the shape of a key. That change in scale does much of the work.

## What about five, seven, five?

The familiar Japanese pattern counts sound units called morae. English speakers usually count syllables. The two systems divide speech differently. A long vowel in Japanese can take two morae while belonging to one syllable.

Some English-language poets use five, seven, and five syllables as a constraint. Others choose a shorter form that lets each image stand without extra description. The poem above deliberately takes the shorter route.

## Try a second version

Start with an observation that places you in a season. Then write down one action you can see or hear. Try moving the seasonal phrase to the end.

the spare key leaves
a shape in the grass
first frost

Now the last line explains how the grass could keep an outline. The same words have turned a discovery into a small puzzle with an answer. When revising your own poem, try both orders before you count syllables. Which image do you want the reader to carry away?`
},
{
  id: "aurora", topic: "Science",
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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
  published: "2026-12-25",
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

async function imageSize(file: string) {
  const {width, height} = await new Bun.Image(Bun.file("public/images/" + file + ".webp")).metadata();
  return {width, height};
}

export const articles = await Promise.all(entries.map(async entry => ({
  size: await imageSize(entry.id),
  small: await imageSize(entry.id + "-small"),
  ...entry,
  imageSource: credits[entry.id],
  path: `/articles/${entry.id}/`,
  minutes: Math.ceil(entry.text.split(/\s+/).length / 200),
  blocks: entry.text.split("\n\n"),
})));
export type Article = typeof articles[number];
