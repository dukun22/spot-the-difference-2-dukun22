// The twelve postcards: names, taglines and the little story that links them.
// Mara paints postcards; Theo prints the copies — and something in the print
// shop keeps quietly changing them. Each level opens with a two-line exchange.

export const LEVELS = [
  { id: 'kyoto', name: 'Kyoto Pagoda Dawn', place: 'Kyoto, Japan',
    story: [['Mara', 'I painted this pagoda at dawn, Theo. The copy came back... different.'],
            ['Theo', 'Then we compare them side by side. Every change, Mara. Find them all.']] },
  { id: 'venice', name: 'Venice Canal Noon', place: 'Venice, Italy',
    story: [['Theo', 'The gondola in your copy is not the gondola I printed.'],
            ['Mara', 'Nothing in this shop stays put. Eyes open, gondolier.']] },
  { id: 'sahara', name: 'Sahara Caravan Dusk', place: 'Sahara Desert',
    story: [['Mara', 'Three camels left the oasis. Count them in the copy.'],
            ['Theo', 'Caravans lose things in the desert. Even printed ones.']] },
  { id: 'arctic', name: 'Arctic Aurora Night', place: 'The Far North',
    story: [['Theo', 'The aurora changed colour overnight. Overnight, Mara.'],
            ['Mara', 'The north is full of tricks. So is your print shop.']] },
  { id: 'santorini', name: 'Santorini Cliff Morning', place: 'Santorini, Greece',
    story: [['Mara', 'Blue domes, white walls — that is Santorini. Or it was.'],
            ['Theo', 'Someone repainted the cliff. Someone always does.']] },
  { id: 'jungle', name: 'Jungle Temple Rain', place: 'The Deep Jungle',
    story: [['Theo', 'The stone face in the copy is watching me.'],
            ['Mara', 'Then watch it back, and note everything that moved.']] },
  { id: 'paris', name: 'Paris Cafe Evening', place: 'Paris, France',
    story: [['Mara', 'A cafe, a bicycle, the tower at dusk. Perfect.'],
            ['Theo', 'Perfect except for the parts that are not.']] },
  { id: 'safari', name: 'Safari Savanna Gold', place: 'The Savanna',
    story: [['Theo', 'Your giraffe has new spots, Mara.'],
            ['Mara', 'And your jeep has a new colour. We are even.']] },
  { id: 'alpine', name: 'Alpine Village Snow', place: 'The Alps',
    story: [['Mara', 'Snow, chalets and one cable car. Mind the details.'],
            ['Theo', 'Details are exactly what this shop eats.']] },
  { id: 'harbour', name: 'Stormlight Harbour', place: 'The Old Harbour',
    story: [['Theo', 'The lighthouse beam points the wrong way in the copy.'],
            ['Mara', 'Ships notice things like that. So should we.']] },
  { id: 'canyon', name: 'Canyon Balloon Sunset', place: 'Red Canyon',
    story: [['Mara', 'Three balloons over the canyon at sunset.'],
            ['Theo', 'Count again, Mara. Slowly.']] },
  { id: 'coral', name: 'Coral Cove Dive', place: 'Coral Cove',
    story: [['Theo', 'Last postcard. Even the treasure is not safe.'],
            ['Mara', 'Then let us finish this, Theo. Every last difference.']] },
];

export const ENDING = [
  ['Mara', 'Twelve postcards, every change found. The shop is quiet at last.'],
  ['Theo', 'Quiet until the next print run, Mara. Keep your eyes open.'],
];

export const MAX_STARS = LEVELS.length * 3;
export const LEVEL_TIME = 240;   // 4 minutes per postcard
export const START_HEARTS = 5;
export const START_HINTS = 3;
