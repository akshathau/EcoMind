// Curated offline guides for common household waste. Keep suggestions safe and material-aware.
window.ECOMIND_ITEM_GUIDES = [
  {
    pattern: /\b(newspapers?|old magazines?|flyers?)\b/i,
    itemName: "Newspapers, magazines & flyers", category: "Paper",
    ideas: [
      {title:"Reuse as gift wrap",description:"Clean pages make colorful wrapping, paper bags, and gift tags.",tools:["Clean paper","Reusable string","Scissors"],steps:["Choose dry pages without private information.","Wrap a small gift or cut pages into tags and paper bags.","Save the string and reuse the paper where practical."],safety:"Keep paper away from flames and food-contact surfaces."},
      {title:"Make paper-mâché decorations",description:"Shredded paper can become a bowl, mask, or lightweight display piece.",tools:["Scrap paper","Flour paste or craft glue","Reusable mold"],steps:["Tear clean paper into strips.","Layer the strips with paste over a reusable mold.","Let the project dry fully before decorating."],safety:"Use a washable work surface and do not make items for food or drink."}
    ], recycling:{method:"Reuse clean, dry paper first, then recycle it if accepted locally.",caution:"Glossy flyers and coated magazines may have different local recycling rules."}
  },
  {
    pattern: /\b(cereal boxes?|snack cartons?)\b/i,
    itemName: "Cereal boxes & snack cartons", category: "Paper & cardboard",
    ideas: [
      {title:"Make drawer dividers",description:"Thin cardboard can separate stationery, craft supplies, or small household items.",tools:["Clean carton","Scissors","Ruler","Paper tape"],steps:["Flatten and cut clean cardboard into strips.","Measure the drawer and trim the strips to its height.","Slot strips together into compartments and fit them into the drawer."],safety:"Use care with scissors and keep the cardboard dry."},
      {title:"Create gift tags and bookmarks",description:"Printed carton panels make sturdy, colorful labels and bookmarks.",tools:["Clean carton","Scissors","Hole punch","String"],steps:["Cut flat sections into tag or bookmark shapes.","Punch a hole in each tag and add reusable string.","Write on the plain side or cover it with scrap paper."],safety:"Remove plastic liners and avoid sharp cut corners."}
    ], recycling:{method:"Reuse clean cardboard, then flatten and recycle if accepted.",caution:"Remove food residue and plastic liners where practical; follow local carton rules."}
  },
  {
    pattern: /\b(cardboard (?:delivery|shipping|shoe) boxes?|delivery boxes?|shipping boxes?|shoe boxes?)\b/i,
    itemName: "Cardboard delivery & shoe boxes", category: "Paper & cardboard",
    ideas: [
      {title:"Use as a storage box",description:"A sturdy box can organize seasonal items, cables, or craft supplies.",tools:["Clean dry box","Scrap paper labels"],steps:["Check that the box is dry and structurally sound.","Add a label and group similar items inside.","Store it off damp floors and reuse it when your needs change."],safety:"Do not store food in a box with ink, glue, or unknown residue."},
      {title:"Build a desk organizer",description:"Small boxes can become compartments for notebooks, pens, and chargers.",tools:["Small boxes","Scissors","Ruler","Paper tape"],steps:["Arrange clean boxes to fit a shelf or drawer.","Trim them to a matching height and cover rough edges with paper tape.","Label each section and keep the organizer dry."],safety:"Use scissors carefully and do not store damaged batteries in cardboard."}
    ], recycling:{method:"Reuse sturdy boxes; flatten worn boxes for paper and cardboard collection.",caution:"Keep cardboard clean and dry, and remove plastic packing materials where practical."}
  },
  {
    pattern: /\b(toilet paper rolls?|paper towel rolls?|cardboard tubes?)\b/i,
    itemName: "Cardboard tubes", category: "Paper & cardboard",
    ideas: [
      {title:"Make seed-starting pots",description:"Short cardboard tubes can hold potting mix for seedlings.",tools:["Clean cardboard tubes","Scissors","Soil","Seeds"],steps:["Cut tubes into short sections.","Snip and fold four tabs at one end to form a base.","Fill with soil, sow seeds, and keep the tubes moist but not waterlogged."],safety:"Use tubes only if clean and dry; move seedlings before the cardboard becomes moldy."},
      {title:"Organize loose cables",description:"A labeled tube keeps unplugged cords from tangling in a drawer.",tools:["Clean dry tube","Paper label"],steps:["Coil each unplugged cable loosely.","Place it inside a tube without forcing tight bends.","Label the tube and store it away from moisture and heat."],safety:"Never store batteries or powered electrical devices in the tube."}
    ], recycling:{method:"Reuse clean tubes; recycle them with paper if your local program accepts them.",caution:"Remove tape or plastic parts where practical."}
  },
  {
    pattern: /\b(egg cartons?|egg boxes?)\b/i,
    itemName: "Egg cartons", category: "Paper & cardboard",
    ideas: [
      {title:"Sort small craft supplies",description:"Individual cups keep buttons, beads, or screws separated during a project.",tools:["Clean dry carton","Labels"],steps:["Use a clean, dry carton with no egg residue.","Sort small supplies into separate cups.","Label the sections and store the carton in a dry place."],safety:"Keep small parts away from young children and pets."},
      {title:"Start seedlings in cardboard cups",description:"Cardboard egg cups can hold seedlings briefly before planting.",tools:["Clean cardboard carton","Potting mix","Seeds"],steps:["Use a clean cardboard carton, not a foam one.","Fill each cup with potting mix and sow a seed.","Keep it on a tray, and transplant before the carton becomes soggy or moldy."],safety:"Do not use cartons contaminated with raw egg; wash hands after handling soil."}
    ], recycling:{method:"Reuse clean cartons; recycle cardboard cartons if accepted locally.",caution:"Foam and plastic cartons need different disposal routes. Check the material and local rules."}
  },
  {
    pattern: /\b(used notebooks?|scrap paper|envelopes?)\b/i,
    itemName: "Notebooks, scrap paper & envelopes", category: "Paper",
    ideas: [
      {title:"Make a pocket notepad",description:"Blank notebook pages and used envelopes can become a small list pad.",tools:["Clean blank paper","Envelope or cardboard cover","String or paper clip"],steps:["Remove any pages containing private information.","Trim clean blank paper to a matching size.","Stack it inside an envelope or cardboard cover and bind one edge."],safety:"Shred or cover personal addresses and account details before reuse or recycling."},
      {title:"Reuse envelopes for organizing",description:"A sturdy envelope can hold receipts, seed packets, or craft patterns.",tools:["Clean envelope","Label"],steps:["Check that the envelope is dry and still closes securely.","Cover old addresses and labels.","Write the new contents on the front and store it with related items."],safety:"Do not reuse envelopes that expose someone else's personal information."}
    ], recycling:{method:"Reuse blank paper first, then recycle clean paper if accepted.",caution:"Remove plastic windows from envelopes if your local paper program requires it."}
  },
  {
    pattern: /\b(?:(?:glass\s+)?(?:jam|pickle|sauce)|glass\s+food)\s+jars?\b/i,
    itemName: "Glass food jars", category: "Glass",
    ideas: [
      {title:"Store dry household items",description:"A washed jar can organize buttons, clips, or other dry supplies.",tools:["Undamaged jar","Warm soapy water","Label"],steps:["Wash the jar and lid thoroughly and let them dry completely.","Check the rim for chips before filling it.","Add dry supplies and label the contents."],safety:"Do not reuse jars that held chemicals; keep glass on a stable shelf."},
      {title:"Root a plant cutting",description:"A clear jar lets you watch roots develop on suitable plant cuttings.",tools:["Clean jar","Fresh water","Plant cutting"],steps:["Fill the jar partway with water.","Place a suitable cutting so its leaves stay above the water.","Keep it in bright indirect light, refresh the water, and pot it once rooted."],safety:"Use only an undamaged jar and keep it away from shelf edges."}
    ], recycling:{method:"Reuse intact jars; empty and rinse them for glass collection if local rules accept them.",caution:"Keep broken glass out of curbside bins unless your local program explicitly allows it."}
  },
  {
    pattern: /\b(glass beverage bottles?|glass drink bottles?)\b/i,
    itemName: "Glass beverage bottles", category: "Glass",
    ideas: [
      {title:"Use as a simple vase",description:"An intact bottle can hold a few cut flowers or leafy stems.",tools:["Clean undamaged bottle","Water","Flowers"],steps:["Wash the bottle and remove the label if easy.","Add fresh water and a few trimmed stems.","Set it on a flat, stable surface and change the water regularly."],safety:"Do not use chipped bottles, cut or drill glass, or leave it where it can fall."},
      {title:"Make a watering reservoir",description:"A clean bottle can provide water to a compatible plant pot for a short time.",tools:["Clean bottle","Plant pot"],steps:["Choose an intact bottle with a secure cap.","Fill it with water and place it upright in a stable pot saucer.","Check the soil and saucer daily; do not leave standing water."],safety:"Do not use bottles that held chemicals or place glass where it could be knocked over."}
    ], recycling:{method:"Reuse intact bottles; empty and rinse them for glass collection where accepted.",caution:"Never put broken glass in a recycling bin unless local instructions say to."}
  },
  {
    pattern: /\b(tin food cans?|aluminum soda cans?|aluminium soda cans?|soda cans?)\b/i,
    itemName: "Food and drink cans", category: "Metal",
    ideas: [
      {title:"Make a desk pen cup",description:"A clean can with a smooth rim can keep pens or brushes together.",tools:["Clean can","Paper or fabric for decoration","Tape"],steps:["Wash the can and inspect the rim carefully.","Use only a can with no sharp edges; cover a questionable rim or choose another project.","Decorate the outside and use it to hold lightweight items."],safety:"Never handle a sharp can lid; ask an adult to prepare cans and keep them away from children."},
      {title:"Organize garden labels",description:"A clean can can store plant labels, ties, or small garden tools.",tools:["Clean smooth-rim can","Labels"],steps:["Check that the can is dry and rust-free.","Add clean plant labels or garden ties.","Keep it under cover and away from children if any edges are sharp."],safety:"Do not use rusty or sharp-edged cans."}
    ], recycling:{method:"Reuse only cans with safe, smooth edges; empty and rinse them for metal collection if accepted.",caution:"Local programs differ on whether can lids should stay attached or be separated."}
  },
  {
    pattern: /\b(metal bottle caps?|metal jar lids?|jar lids?|metal caps?)\b/i,
    itemName: "Metal caps and jar lids", category: "Metal",
    ideas: [
      {title:"Use as large-piece counters",description:"Clean caps can help with simple counting or sorting activities.",tools:["Clean caps with smooth edges","Small tray"],steps:["Inspect every cap and set aside any with sharp or bent edges.","Use larger smooth caps as counters on a tray.","Wash and dry them before storing."],safety:"Caps are choking hazards. Supervise children and pets, and do not give small caps to young children."},
      {title:"Sort them for a craft collection",description:"Clean caps can be grouped by color for a future supervised craft project.",tools:["Clean caps","Lidded container"],steps:["Rinse and dry caps completely.","Sort them by size or color in a labeled container.","Use them only in a project that does not require cutting or sharp edges."],safety:"Do not flatten, cut, or heat metal caps at home."}
    ], recycling:{method:"Collect caps only if a local metal recycler accepts them separately or attached to containers.",caution:"Small caps can be missed by sorting machinery; follow the collection site's exact instructions."}
  },
  {
    pattern: /\b(used aluminum foil|used aluminium foil|aluminum foil|aluminium foil)\b/i,
    itemName: "Aluminum foil", category: "Metal",
    ideas: [
      {title:"Reuse clean foil for crafts",description:"Clean foil scraps can add a reflective surface to art or model-making.",tools:["Clean dry foil","Cardboard","Craft glue"],steps:["Set aside only foil without food, grease, or chemical residue.","Smooth it gently and attach it to cardboard for a craft surface.","Keep the finished project dry and reuse the foil where it remains intact."],safety:"Foil can have sharp edges; keep scraps away from young children."},
      {title:"Save clean foil for metal collection",description:"Foil that is too worn for reuse may be recyclable if your local program accepts it.",tools:["Clean foil","Local recycling guidance"],steps:["Remove food and let the foil dry.","Combine small clean pieces into a loose ball if your program recommends it.","Keep it separate until the next collection."],safety:"Greasy or food-soiled foil may not be accepted; check before recycling."}
    ], recycling:{method:"Reuse clean foil, then recycle it only where local services accept aluminum foil.",caution:"Foil collection rules vary; greasy foil is often excluded."}
  },
  {
    pattern: /\b(old t[- ]?shirts?|jeans|worn[- ]out clothes|old clothes|clothing)\b/i,
    itemName: "Old clothes", category: "Textiles",
    ideas: [
      {title:"Patch and keep wearing",description:"Sound fabric from jeans or a shirt can repair a small tear or worn knee.",tools:["Clean fabric scrap","Needle and thread","Scissors"],steps:["Wash the garment and choose a clean patch slightly larger than the tear.","Round the patch corners and stitch it over the worn area.","Check the repair after washing before wearing it again."],safety:"Use needles and scissors carefully; ask for help if needed."},
      {title:"Turn a T-shirt into a tote",description:"A clean, sturdy shirt can become a light reusable carry bag.",tools:["Clean T-shirt","Scissors"],steps:["Cut off the sleeves and widen the neck opening for handles.","Cut fringe along the lower edge and tie matching strips into knots.","Test the bag with a light load and reinforce loose knots."],safety:"Do not carry heavy or sharp objects in a no-sew bag."}
    ], recycling:{method:"Donate wearable clean clothes; use textile collection for damaged fabric where available.",caution:"Keep textiles dry and confirm the collector accepts the fabric type."}
  },
  {
    pattern: /\b(single socks?|mismatched socks?|odd socks?)\b/i,
    itemName: "Single or mismatched socks", category: "Textiles",
    ideas: [
      {title:"Make a reusable dusting mitt",description:"A clean sock can slip over a hand to dust shelves and blinds.",tools:["Clean sock"],steps:["Wash and dry the sock.","Slip it over your hand and use it on dry surfaces.","Turn it inside out, wash it, and reuse it."],safety:"Do not use a sock with loose threads near fans or moving machinery."},
      {title:"Protect small items in storage",description:"A clean sock can cushion a reusable bottle, glasses case, or delicate ornament.",tools:["Clean sock","Stored item"],steps:["Check the sock for holes and wash it.","Place a small clean item inside without stretching the fabric.","Store it in a dry drawer or box."],safety:"Do not use socks to store food, batteries, or leaking items."}
    ], recycling:{method:"Reuse clean socks; check for a textile take-back program if they are too worn.",caution:"Do not donate socks that are wet, moldy, or badly soiled."}
  },
  {
    pattern: /\b(scrap fabric|torn bedsheets?|old towels?|fabric scraps?)\b/i,
    itemName: "Fabric scraps, sheets & towels", category: "Textiles",
    ideas: [
      {title:"Cut reusable cleaning cloths",description:"Worn cotton towels and sheets can become washable cloths for household cleanup.",tools:["Clean cotton fabric","Scissors"],steps:["Wash and dry the fabric first.","Cut it into cloths sized for the jobs you do.","Keep clean and used cloths separate, then launder and reuse."],safety:"Do not use cloths contaminated with solvents, oils, or hazardous chemicals."},
      {title:"Braid a small basket",description:"Long fabric strips can be braided and coiled into a holder for lightweight items.",tools:["Clean fabric strips","Needle and thread","Scissors"],steps:["Cut fabric into long strips and braid three together.","Coil the braid into a base and stitch the coils together.","Continue upward to form shallow sides, securing the end."],safety:"Use the basket for dry, light items and check the stitching regularly."}
    ], recycling:{method:"Reuse clean fabric; ask a local textile collection service about worn or mixed-fiber items.",caution:"Keep textiles dry and do not place them in curbside recycling unless accepted."}
  },
  {
    pattern: /\b(buttons?|zippers?|shoelaces?)\b/i,
    itemName: "Buttons, zippers & shoelaces", category: "Textiles & accessories",
    ideas: [
      {title:"Keep a small mending kit",description:"Working buttons, zippers, and laces are useful spare parts for clothing and bags.",tools:["Clean small parts","Labeled tin or pouch"],steps:["Remove only parts that can be detached safely from an unusable item.","Sort buttons, zippers, and laces by type.","Store them in a labeled container for future repairs."],safety:"Keep small parts and sharp zipper teeth away from young children and pets."},
      {title:"Reuse laces as garden ties",description:"A clean shoelace can loosely secure a plant to a stake or bundle reusable items.",tools:["Clean shoelace","Garden stake"],steps:["Check the lace for fraying and wash it if needed.","Tie it loosely around a plant stem and support, leaving room to grow.","Check the tie regularly and remove it if it rubs or constricts the stem."],safety:"Do not use a tie to support heavy loads or leave loose cord where wildlife can become tangled."}
    ], recycling:{method:"Save usable parts for repairs or crafts; dispose of damaged mixed-material pieces according to local guidance.",caution:"Small hardware may not be accepted in textile recycling."}
  },
  {
    pattern: /\b(fruit(?: and vegetable)? peels?|vegetable peels?|banana peels?|orange peels?|potato peels?)\b/i,
    itemName: "Fruit & vegetable peels", category: "Food scraps",
    ideas: [
      {title:"Add suitable scraps to compost",description:"Many fruit and vegetable peels can become compost when a suitable system is available.",tools:["Compost bin or local food-scrap service"],steps:["Separate peels from stickers, produce bags, and packaging.","Add them to a compost system that accepts food scraps and balance with dry material as directed.","Keep the bin covered and follow the program's care instructions."],safety:"Do not compost spoiled or contaminated food in a system that does not accept it."},
      {title:"Use fresh citrus zest in cooking",description:"Clean lemon or orange zest can add flavor before the remaining peel is composted.",tools:["Washed edible citrus","Clean grater"],steps:["Wash the fruit before peeling it.","Grate only the colored outer zest, avoiding the bitter white pith.","Use the zest promptly in a recipe, then compost the remaining peel if accepted."],safety:"Use only fresh edible fruit and a clean grater; avoid zest from inedible or chemically treated decorative fruit."}
    ], recycling:{method:"Compost suitable peels or use a local food-scrap collection service.",caution:"Compost systems differ in what they accept; check local instructions."}
  },
  {
    pattern: /\b(eggshells?|nutshells?|walnut shells?|pistachio shells?)\b/i,
    itemName: "Eggshells & nutshells", category: "Food scraps",
    ideas: [
      {title:"Add shells to compost",description:"Crushed eggshells and some nutshells can be added to an appropriate compost system.",tools:["Compost bin","Clean eggshells or untreated nutshells"],steps:["Rinse eggshells and let them dry.","Crush them into small pieces.","Add them to a compost system that accepts shells and mix as directed."],safety:"Do not use shells from salted, oily, or flavored foods in a compost program that excludes them."},
      {title:"Make a small craft mosaic",description:"Clean, dry shell pieces can add texture to a supervised craft on cardboard.",tools:["Clean shells","Cardboard","Craft glue"],steps:["Rinse and dry shells completely.","Break them into pieces inside a bag using gentle pressure, with adult help.","Glue pieces onto cardboard and let the project dry."],safety:"Shell fragments can have sharp edges; adults should handle breaking and keep fragments away from children and pets."}
    ], recycling:{method:"Compost shells only if your local or home compost system accepts them.",caution:"Shells are not accepted in every food-waste program; check local instructions."}
  },
  {
    pattern: /\b(coffee grounds?|tea bags?|used tea leaves?)\b/i,
    itemName: "Coffee grounds & tea bags", category: "Food scraps",
    ideas: [
      {title:"Add grounds or leaves to compost",description:"Used coffee grounds and tea leaves can go into compost when accepted by the system.",tools:["Compost bin or food-scrap service"],steps:["Let used grounds or leaves cool.","Remove staples, plastic tags, and non-compostable tea-bag material.","Add them in small amounts and mix with other compost materials."],safety:"Do not assume tea bags are plastic-free; check the packaging or empty the leaves out."},
      {title:"Make a small paper dye test",description:"Cooled coffee or tea can tint scrap paper for art and labels.",tools:["Cooled coffee or tea","Scrap paper","Tray"],steps:["Pour a small amount of cooled drink into a shallow tray.","Brush or dip scrap paper briefly, then let it dry flat.","Use the tinted paper for labels or craft projects."],safety:"This is for craft paper only, not food packaging; clean spills promptly."}
    ], recycling:{method:"Compost grounds and tea leaves where accepted; separate non-compostable bag parts.",caution:"Check tea-bag material and local compost rules."}
  },
  {
    pattern: /\b(stale bread|leftover food|food scraps?|leftovers?)\b/i,
    itemName: "Stale bread & leftover food", category: "Food scraps",
    ideas: [
      {title:"Use safe stale bread in a recipe",description:"Bread that is dry but still safe can become crumbs or croutons.",tools:["Bread without mold","Oven or pan","Clean container"],steps:["Check carefully for mold or an unusual smell; discard if unsafe.","Crumble or cube the bread and toast it until dry and crisp.","Cool completely and store in a clean sealed container."],safety:"Do not use moldy bread. Follow safe food storage and cooking practices."},
      {title:"Freeze or share safe leftovers",description:"Food handled and stored safely can often be saved for another meal.",tools:["Clean food-safe container","Freezer label"],steps:["Check that the food has been stored safely and is still suitable to eat.","Pack it in a clean container and label the date and contents.","Refrigerate or freeze promptly and reheat according to food-safety guidance."],safety:"When in doubt about storage time or temperature, discard the food; do not feed scraps to wildlife."}
    ], recycling:{method:"Use safe food promptly or compost suitable scraps through an accepted system.",caution:"Follow local food-safety advice and your compost service's accepted-items list."}
  },
  {
    pattern: /\b(charging cables?|old cables?|broken earphones?|old earphones?)\b/i,
    itemName: "Charging cables & earphones", category: "Electronics",
    ideas: [
      {title:"Keep a working spare",description:"An intact compatible cable or earphones can serve as a labeled backup.",tools:["Compatible device","Label or reusable tie"],steps:["Inspect for fraying, exposed wire, heat damage, or loose connectors.","Test only if the item looks safe and is compatible with the device.","Label it and store it loosely coiled in a dry place."],safety:"Stop using damaged or unusually hot electronics; do not repair by cutting or splicing wires."},
      {title:"Offer working accessories for reuse",description:"A clean, working accessory may be useful to a repair group or electronics reuse program.",tools:["Working accessory","Local reuse or e-waste collection point"],steps:["Clean the accessory and confirm it works safely.","Check whether a local school, repair group, or reuse service accepts it.","Use e-waste collection if it is broken or no longer compatible."],safety:"Do not place cables or electronics in household recycling."}
    ], recycling:{method:"Use an electronics retailer or accepted e-waste collection service for broken accessories.",caution:"Keep cables out of curbside recycling; confirm the collection point accepts them."}
  },
  {
    pattern: /\b(dead batteries|used batteries|old batteries|batteries)\b/i,
    itemName: "Used batteries", category: "Battery waste",
    ideas: [
      {title:"Set aside for a battery collection point",description:"Batteries should be collected separately so their materials and fire risks are handled correctly.",tools:["Dry container","Battery collection location"],steps:["Keep batteries in a cool, dry place away from metal objects.","Separate damaged or leaking batteries and ask the local hazardous-waste service for instructions.","Take them to a collection point that specifically accepts that battery type."],safety:"Do not open, puncture, crush, heat, recharge disposable batteries, or put loose batteries in household recycling."}
    ], recycling:{method:"Use a battery take-back or hazardous-waste collection service that accepts the battery type.",caution:"Damaged, swollen, hot, or leaking batteries need special handling; ask local authorities or the manufacturer."}
  },
  {
    pattern: /\b(cds?|dvds?|discs?|keyboard keys?|old keyboard)\b/i,
    itemName: "CDs, DVDs & keyboard keys", category: "Electronics & mixed materials",
    ideas: [
      {title:"Pass on usable discs or keyboard",description:"Working media or a working keyboard may still be useful to another person or community group.",tools:["Clean working item","Reuse group or donation point"],steps:["Check discs for deep scratches and test the keyboard if safe.","Offer working items to a local reuse group or someone who can use them.","Keep them in a protective case or dry storage until passed on."],safety:"Do not pry open electronics or handle discs with cracked, sharp edges."},
      {title:"Use intact discs as craft palettes",description:"A clean, intact disc can serve as a small palette for non-food craft paint.",tools:["Intact disc","Craft paint"],steps:["Wash and dry an uncracked disc.","Use it only for craft paint, not for food or hot items.","Wipe it clean after use and stop if it cracks."],safety:"Do not cut, sand, or heat discs; recycle through a specialist program if available."}
    ], recycling:{method:"Reuse working items; ask an electronics or media recycler about non-working discs and keyboards.",caution:"These mixed materials are rarely accepted in ordinary curbside recycling."}
  },
  {
    pattern: /\b(broken ceramic mugs?|broken plates?|broken ceramics?|ceramic shards?)\b/i,
    itemName: "Broken ceramic mugs & plates", category: "Ceramic waste",
    ideas: [
      {title:"Reuse only safe, intact pieces",description:"If a mug or plate is broken, keep only pieces with smooth, unbroken edges for non-food display; discard sharp fragments safely.",tools:["Protective gloves","Sturdy container"],steps:["Do not handle shards with bare hands.","Separate any smooth intact part only if it can be moved safely.","Wrap sharp fragments and place them in a rigid container for disposal as locally directed."],safety:"Do not use broken ceramics for food, drainage, or children's crafts; fragments can cut skin."}
    ], recycling:{method:"Most curbside glass programs do not accept ceramics; follow local guidance for broken ceramics.",caution:"Wrap shards securely and label the container if your local waste service recommends it."}
  },
  {
    pattern: /\b(wine corks?|popsicle sticks?|toothpicks?)\b/i,
    itemName: "Corks, craft sticks & toothpicks", category: "Wood & cork",
    ideas: [
      {title:"Make garden markers from corks or craft sticks",description:"Clean corks and unused craft sticks can label seed trays or plant pots.",tools:["Clean corks or unused sticks","Marker","Plant label stakes"],steps:["Choose clean, uncoated corks or unused sticks without splinters.","Write a plant name on each piece.","Attach it to a stake or place it beside the pot."],safety:"Do not reuse toothpicks for food; keep short pointed pieces away from children and pets."},
      {title:"Create a small cork-board craft",description:"Clean natural corks can be cut by an adult and attached to cardboard for a pin board.",tools:["Clean natural corks","Cardboard backing","Craft glue"],steps:["Confirm the cork is natural and clean.","Ask an adult to cut corks into safe pieces if needed.","Glue them to a sturdy backing and let it dry fully."],safety:"Skip painted or plastic corks; use care with cutting tools and pins."}
    ], recycling:{method:"Reuse clean natural cork where possible; check for cork take-back or compost options locally.",caution:"Coated sticks, toothpicks, and synthetic corks may not be compostable."}
  },
  {
    pattern: /\b(old light ?bulbs?|lightbulbs?|cfl bulbs?|fluorescent bulbs?)\b/i,
    itemName: "Old lightbulbs", category: "Specialty recycling",
    ideas: [
      {title:"Reuse only a working bulb",description:"A working bulb can continue in a compatible lamp or fixture.",tools:["Compatible lamp","Bulb packaging or model details"],steps:["Check that the bulb is intact and matches the fixture rating.","Turn the fixture off before installing it.","Store a spare bulb in its protective packaging."],safety:"Do not use cracked, exposed, or incompatible bulbs; never dismantle a bulb for a craft."},
      {title:"Take a dead bulb to the right collection",description:"Some bulbs require special handling, especially fluorescent and compact fluorescent types.",tools:["Bulb packaging if available","Local collection guidance"],steps:["Identify the bulb type from its base or packaging if safe.","Keep it intact and away from children.","Use a retailer or local hazardous-waste collection point that accepts that bulb type."],safety:"Do not break bulbs. If one breaks, follow local cleanup guidance and ventilate the area."}
    ], recycling:{method:"Use a bulb take-back or hazardous-waste point that accepts the specific bulb type.",caution:"Do not assume bulbs belong in glass recycling; collection rules vary by bulb type."}
  },
  {
    pattern: /\b(plastic wrap|cling film|cling wrap|stretch film|food wrap)\b/i,
    itemName: "Plastic wrap / cling film", category: "Flexible plastic",
    ideas: [
      {title:"Reuse a clean unused piece for a seed tray",description:"A clean, unused offcut can act as a short-term humidity cover while seeds sprout.",tools:["Clean unused plastic wrap","Seed tray"],steps:["Drape the wrap loosely over a seed tray, leaving a small opening for airflow.","Check the tray daily and remove the cover as soon as seedlings appear.","Reuse the offcut for another short seed-starting session if it remains clean and intact."],safety:"Keep plastic away from children and pets, do not seal seedlings airtight, and never place it near heat or a flame."},
      {title:"Use clean wrap to cover a craft palette",description:"A clean unused piece can keep non-food craft paint from drying during a short project break.",tools:["Clean unused plastic wrap","Craft palette"],steps:["Stretch a small piece over a non-food craft palette between sessions.","Remove it before using the palette again and keep the wrap away from children.","Reuse it only while clean and intact; dispose of paint-contaminated wrap according to local rules."],safety:"Never reuse used food wrap to cover food, and keep film away from heat and flames."},
      {title:"Reuse clean wrap for a short craft session",description:"A clean piece can protect a non-food work surface or cover reusable craft materials briefly.",tools:["Clean, intact plastic wrap","Craft materials"],steps:["Use only a clean piece with no food residue or tears.","Lay it over a non-food craft surface or materials during a short break.","Remove it before returning to food preparation and keep it away from heat.","Reuse it only while clean and intact, then check local flexible-film collection rules."],safety:"Do not use craft-contaminated wrap on food. Keep film away from children, pets, heaters, and flames."}
    ], recycling:{method:"Use only a collection point that specifically accepts clean, dry flexible film.",caution:"Used cling film is often not accepted in curbside recycling, especially when it has food residue. Check local instructions before disposal."}
  },
  {
    pattern: /\b(pet\s+(?:water\s+and\s+)?soda bottles?|pet water bottles?|pet water and soda bottles?|plastic water bottles?|plastic soda bottles?)\b/i,
    itemName: "PET water & soda bottles", category: "Plastic",
    ideas: [
      {title:"Make a bottle planter",description:"A clean bottle can hold a small herb or plant after safe preparation.",tools:["Clean bottle","Scissors","Soil","Plant"],steps:["Rinse the bottle and remove the label.","Ask an adult to cut it and cover or smooth the edge.","Add drainage holes, soil, and a small plant; place it on a tray."],safety:"Do not use bottles that held chemicals or cut bottles with sharp exposed edges."},
      {title:"Use as a watering bottle",description:"A bottle with a secure cap can water potted plants gently.",tools:["Clean bottle","Cap","Pin"],steps:["Rinse the bottle and fill it with water.","Ask an adult to make small holes in the cap.","Use it to water plants and rinse it after use."],safety:"Keep bottles away from small children and do not reuse chemical containers."}
    ], recycling:{method:"Reuse clean bottles; empty and rinse them for PET collection if locally accepted.",caution:"Check the resin code and local instructions for caps and labels."}
  },
  {
    pattern: /\b(milk pouches?|plastic carry bags?|carrier bags?|shopping bags?)\b/i,
    itemName: "Milk pouches & plastic carry bags", category: "Flexible plastic",
    ideas: [
      {title:"Reuse a clean carry bag for shopping",description:"A sturdy bag can make another trip for lightweight goods.",tools:["Clean undamaged bag"],steps:["Check for tears and clean the bag if needed.","Keep it near your reusable shopping bags.","Use it again for lightweight items and store it dry."],safety:"Keep plastic bags away from children and animals; do not carry heavy or sharp items."},
      {title:"Use a clean pouch for non-food craft storage",description:"A washed and fully dried pouch can hold small non-food craft supplies temporarily.",tools:["Clean pouch","Scissors if needed"],steps:["Rinse the pouch thoroughly and let it dry completely.","Use it only for clean non-food items such as craft scraps.","Reuse it only while the seams remain sound."],safety:"Do not use milk pouches to store drinking water or food after reuse."}
    ], recycling:{method:"Use bags again, then take flexible film or pouches to a collection point that specifically accepts them.",caution:"Flexible plastic often does not belong in curbside bins; confirm acceptance first."}
  },
  {
    pattern: /\b(shampoo,\s*lotion,\s*(?:and\s+)?detergent bottles?|shampoo bottles?|lotion bottles?|detergent bottles?|soap bottles?)\b/i,
    itemName: "Shampoo, lotion & detergent bottles", category: "Plastic containers",
    ideas: [
      {title:"Refill the original container",description:"A refillable container can be used again for the same product when its label permits it.",tools:["Clean bottle","Compatible refill"],steps:["Check the bottle and cap for cracks or residue.","Rinse only if the product instructions allow it and let it dry fully.","Refill with the same product type and keep the original label."],safety:"Never mix cleaning products or use chemical bottles for food, drink, or personal-care products."},
      {title:"Turn an empty bottle into a bathroom organizer",description:"A clean container can hold non-food craft or bathroom supplies.",tools:["Empty bottle","Warm water","Label"],steps:["Rinse the bottle thoroughly and let it dry completely.","Use it only for non-food storage such as cotton pads or craft items.","Label it clearly and keep it away from children."],safety:"Do not cut detergent bottles unless an adult can smooth and cover every edge."}
    ], recycling:{method:"Reuse only for the same compatible product or non-food storage; rinse and recycle if accepted locally.",caution:"Do not mix products; follow the container label and local plastic recycling rules."}
  },
  {
    pattern: /\b(yogurt cups?|yoghurt cups?|ice cream tubs?|takeout containers?|takeaway containers?)\b/i,
    itemName: "Yogurt cups, tubs & takeout containers", category: "Plastic containers",
    ideas: [
      {title:"Start a seedling",description:"A clean tub can hold potting mix for a short-term seedling project.",tools:["Clean tub","Soil","Seeds","Tray"],steps:["Wash the container and let it dry.","Ask an adult to add drainage holes if the material is safe to pierce.","Add soil and seeds, then place it on a tray and monitor moisture."],safety:"Do not use cracked containers or reuse them for food unless they are clearly food-safe and intended for repeated use."},
      {title:"Sort craft or hardware supplies",description:"A clean tub with a lid can organize non-food household items.",tools:["Clean dry tub","Labels"],steps:["Check the tub for cracks and wash it thoroughly.","Place dry craft supplies or small hardware inside.","Label the contents and keep small parts away from children."],safety:"Do not microwave or store food in a single-use container unless its label says it is safe."}
    ], recycling:{method:"Reuse clean containers for non-food purposes; recycle only if the resin type is accepted locally.",caution:"Rinse food residue and check recycling symbols and local rules."}
  },
  {
    pattern: /\b(bottle caps?|plastic caps?|straws?|disposable cutlery|plastic forks?|plastic spoons?)\b/i,
    itemName: "Caps, straws & disposable cutlery", category: "Plastic",
    ideas: [
      {title:"Use clean caps as sorting counters",description:"Large, clean caps can help with simple color-sorting or counting activities.",tools:["Clean large caps","Tray"],steps:["Wash and dry caps.","Sort them by color or use them as counters on a tray.","Store them in a closed container after the activity."],safety:"Caps are choking hazards; supervise children and pets and avoid small pieces around young children."},
      {title:"Use sturdy cutlery as plant labels",description:"A clean, uncracked plastic spoon can be labeled for a garden pot.",tools:["Clean sturdy plastic spoon","Permanent marker"],steps:["Wash the cutlery and check it for cracks or sharp edges.","Write the plant name on the handle.","Place it beside the pot and remove it if it becomes brittle."],safety:"Do not reuse disposable straws or cutlery for eating; discard cracked items safely."}
    ], recycling:{method:"Reuse only clean, durable pieces for non-food tasks; check local rules for caps and rigid plastic.",caution:"Straws and disposable cutlery are rarely accepted in curbside recycling."}
  },
  {
    pattern: /\b(broken plastic buckets?|broken plastic toys?|broken buckets?|broken toys?)\b/i,
    itemName: "Broken plastic buckets & toys", category: "Plastic & mixed materials",
    ideas: [
      {title:"Salvage only safe, intact parts",description:"Large, smooth components may be useful for non-food sorting or craft storage.",tools:["Clean intact parts","Storage box"],steps:["Wash the item and inspect it for cracks, sharp edges, and loose parts.","Keep only large, safe, intact components for non-food sorting or crafts.","Store them securely and discard pieces that are brittle or damaged."],safety:"Do not give broken toys to children or pets; small parts can choke and cracked plastic can cut."},
      {title:"Check material take-back options",description:"Some brands and local programs accept specific hard plastics or toys for recovery.",tools:["Product label","Local recycling guidance"],steps:["Look for a material mark or manufacturer take-back program.","Ask a local recycler whether the item and plastic type are accepted.","Separate batteries or electronic parts only if they are designed to be removed safely."],safety:"Do not burn plastic or dismantle electronic toys with batteries inside."}
    ], recycling:{method:"Use a toy or hard-plastic take-back program where accepted; otherwise follow local waste guidance.",caution:"Mixed-material toys and broken plastic are often excluded from curbside recycling."}
  }
];
