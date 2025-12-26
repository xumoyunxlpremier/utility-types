// //Partial >
// //1-masala
// type Food = {
//   plov: string;
//   shashlik: string;
//   lagmon: string;
// };
// type FlexibleFood = Partial<Food>;

// // 2-masala
// type Costume = {
//   mask: string;
//   cape: string;
//   boots: string;
// };

// type FlexibleCostume = Partial<Costume>;

// // 3-masala
// type Garden = {
//   rose: number;
//   tulip: number;
//   sunflower: number;
// };

// type OptionalGarden = Partial<Garden>;

// // 4-masala
// type TravelPlan = {
//   paris: boolean;
//   tokyo: boolean;
//   newYork: boolean;
// };

// type FlexibleTravel = Partial<TravelPlan>;

// // 5-masala
// type Books = {
//   novel: string;
//   biography: string;
//   poetry: string;
// };

// type OptionalBooks = Partial<Books>;

// // 6-masala
// type SportGear = {
//   ball: string;
//   racket: string;
//   shoes: string;
// };

// type FlexibleGear = Partial<SportGear>;

// // 7-masala
// type Colors = {
//   red: string;
//   blue: string;
//   green: string;
// };

// type OptionalColors = Partial<Colors>;

// // 8-masala
// type Instruments = {
//   guitar: string;
//   piano: string;
//   violin: string;
// };

// type FlexibleInstruments = Partial<Instruments>;

// // 9-masala
// type Movies = {
//   action: string;
//   comedy: string;
//   drama: string;
// };

// type OptionalMovies = Partial<Movies>;

// // 10-masala
// type Animals = {
//   cat: string;
//   dog: string;
//   bird: string;
// };

// type FlexibleAnimals = Partial<Animals>;

// //Readonly
// // 1-masala
// type Recipe = {
//   soup: string;
//   salad: string;
//   dessert: string;
// };

// type LockedRecipe = Readonly<Recipe>;

// // 2-masala
// type Library = {
//   fiction: string;
//   nonFiction: string;
//   science: string;
// };

// type FixedLibrary = Readonly<Library>;

// // 3-masala
// type Plants = {
//   cactus: number;
//   fern: number;
//   orchid: number;
// };

// type LockedPlants = Readonly<Plants>;

// // 4-masala
// type Map = {
//   europe: boolean;
//   asia: boolean;
//   africa: boolean;
// };

// type FixedMap = Readonly<Map>;

// // 5-masala
// type Lessons = {
//   math: string;
//   history: string;
//   biology: string;
// };

// type LockedLessons = Readonly<Lessons>;

// // 6-masala
// type Gear = {
//   dumbbell: string;
//   yogaMat: string;
//   gloves: string;
// };

// type FixedGear = Readonly<Gear>;

// // 7-masala
// type Palette = {
//   yellow: string;
//   purple: string;
//   orange: string;
// };

// type LockedPalette = Readonly<Palette>;

// // 8-masala
// type MusicTools = {
//   drum: string;
//   flute: string;
//   trumpet: string;
// };

// type FixedMusicTools = Readonly<MusicTools>;

// // 9-masala
// type Films = {
//   thriller: string;
//   romance: string;
//   sciFi: string;
// };

// type LockedFilms = Readonly<Films>;

// // 10-masala
// type Pets = {
//   hamster: string;
//   rabbit: string;
//   fish: string;
// };

// type FixedPets = Readonly<Pets>;

// //Pick
// // 1-masala
// type FoodMenu = {
//   plov: string;
//   shashlik: string;
//   lagmon: string;
//   samsa: string;
// };

// type ShortMenu = Pick<FoodMenu, "plov" | "shashlik">;

// // 2-masala
// type HeroCostume = {
//   mask: string;
//   cape: string;
//   belt: string;
//   boots: string;
// };

// type SelectedCostume = Pick<HeroCostume, "mask" | "cape">;

// // 3-masala
// type Flowers = {
//   rose: number;
//   tulip: number;
//   sunflower: number;
//   daisy: number;
// };

// type ChosenFlowers = Pick<Flowers, "rose" | "tulip">;

// // 4-masala
// type Destinations = {
//   paris: boolean;
//   tokyo: boolean;
//   newYork: boolean;
//   london: boolean;
// };

// type SelectedDestinations = Pick<Destinations, "paris" | "tokyo">;

// // 5-masala
// type LibraryBooks = {
//   novel: string;
//   poetry: string;
//   biography: string;
//   history: string;
// };

// type ChosenBooks = Pick<LibraryBooks, "novel" | "poetry">;

// // 6-masala
// type SportEquipment = {
//   ball: string;
//   racket: string;
//   shoes: string;
//   gloves: string;
// };

// type SelectedEquipment = Pick<SportEquipment, "ball" | "racket">;

// // 7-masala
// type ColorPalette = {
//   red: string;
//   blue: string;
//   green: string;
//   yellow: string;
// };

// type ChosenColors = Pick<ColorPalette, "red" | "blue">;

// // 8-masala
// type MusicInstruments = {
//   guitar: string;
//   piano: string;
//   violin: string;
//   drum: string;
// };

// type SelectedInstruments = Pick<MusicInstruments, "guitar" | "piano">;

// // 9-masala
// type MovieList = {
//   comedy: string;
//   drama: string;
//   action: string;
//   sciFi: string;
// };

// type ChosenMovies = Pick<MovieList, "comedy" | "drama">;

// // 10-masala
// type PetList = {
//   cat: string;
//   dog: string;
//   bird: string;
//   fish: string;
// };

// type ChosenPets = Pick<PetList, "cat" | "dog">;

// //Omit
// // 1-masala
// type FullMenu = {
//   plov: string;
//   shashlik: string;
//   lagmon: string;
//   samsa: string;
// };

// type NoLagmonMenu = Omit<FullMenu, "lagmon">;

// // 2-masala
// type FullCostume = {
//   mask: string;
//   cape: string;
//   belt: string;
//   boots: string;
// };

// type NoCapeCostume = Omit<FullCostume, "cape">;

// // 3-masala
// type FullGarden = {
//   rose: number;
//   tulip: number;
//   sunflower: number;
//   daisy: number;
// };

// type NoSunflowerGarden = Omit<FullGarden, "sunflower">;

// // 4-masala
// type FullTravel = {
//   paris: boolean;
//   tokyo: boolean;
//   newYork: boolean;
//   london: boolean;
// };

// type NoNewYorkTravel = Omit<FullTravel, "newYork">;

// // 5-masala
// type FullBooks = {
//   novel: string;
//   poetry: string;
//   biography: string;
//   history: string;
// };

// type NoHistoryBooks = Omit<FullBooks, "history">;

// // 6-masala
// type FullGear = {
//   ball: string;
//   racket: string;
//   shoes: string;
//   gloves: string;
// };

// type NoGlovesGear = Omit<FullGear, "gloves">;

// // 7-masala
// type FullPalette = {
//   red: string;
//   blue: string;
//   green: string;
//   yellow: string;
// };

// type NoYellowPalette = Omit<FullPalette, "yellow">;

// // 8-masala
// type FullInstruments = {
//   guitar: string;
//   piano: string;
//   violin: string;
//   drum: string;
// };

// type NoDrumInstruments = Omit<FullInstruments, "drum">;

// // 9-masala
// type FullMovies = {
//   comedy: string;
//   drama: string;
//   action: string;
//   sciFi: string;
// };

// type NoSciFiMovies = Omit<FullMovies, "sciFi">;

// // 10-masala
// type FullPets = {
//   cat: string;
//   dog: string;
//   bird: string;
//   fish: string;
// };

// type NoFishPets = Omit<FullPets, "fish">;

// //exlucde

// // 1-masala
// type FoodUnion = "plov" | "shashlik" | "lagmon" | "samsa";

// type NoLagmon = Exclude<FoodUnion, "lagmon">;

// // 2-masala
// type CostumeUnion = "mask" | "cape" | "belt" | "boots";

// type NoCape = Exclude<CostumeUnion, "cape">;

// // 3-masala
// type FlowerUnion = "rose" | "tulip" | "sunflower" | "daisy";

// type NoSunflower = Exclude<FlowerUnion, "sunflower">;

// // 4-masala
// type TravelUnion = "paris" | "tokyo" | "newYork" | "london";

// type NoNewYork = Exclude<TravelUnion, "newYork">;

// // 5-masala
// type BookUnion = "novel" | "poetry" | "biography" | "history";

// type NoHistory = Exclude<BookUnion, "history">;

// // 6-masala
// type GearUnion = "ball" | "racket" | "shoes" | "gloves";

// type NoGloves = Exclude<GearUnion, "gloves">;

// // 7-masala
// type ColorUnion = "red" | "blue" | "green" | "yellow";

// type NoYellow = Exclude<ColorUnion, "yellow">;

// // 8-masala
// type InstrumentUnion = "guitar" | "piano" | "violin" | "drum";

// type NoDrum = Exclude<InstrumentUnion, "drum">;

// // 9-masala
// type MovieUnion = "comedy" | "drama" | "action" | "sciFi";

// type NoSciFi = Exclude<MovieUnion, "sciFi">;

// // 10-masala
// type PetUnion = "cat" | "dog" | "bird" | "fish";

// type NoFish = Exclude<PetUnion, "fish">;

// //extract

// // 1-masala
// type FoodUnion = "plov" | "shashlik" | "lagmon" | "samsa";

// type OnlyPlovShashlik = Extract<
//   FoodUnion,
//   "plov" | "shashlik"
// >;


// // 2-masala
// type CostumeUnion = "mask" | "cape" | "belt" | "boots";

// type OnlyMaskCape = Extract<
//   CostumeUnion,
//   "mask" | "cape"
// >;


// // 3-masala
// type FlowerUnion = "rose" | "tulip" | "sunflower" | "daisy";

// type OnlyRoseTulip = Extract<
//   FlowerUnion,
//   "rose" | "tulip"
// >;


// // 4-masala
// type TravelUnion = "paris" | "tokyo" | "newYork" | "london";

// type OnlyParisTokyo = Extract<
//   TravelUnion,
//   "paris" | "tokyo"
// >;


// // 5-masala
// type BookUnion = "novel" | "poetry" | "biography" | "history";

// type OnlyNovelPoetry = Extract<
//   BookUnion,
//   "novel" | "poetry"
// >;


// // 6-masala
// type GearUnion = "ball" | "racket" | "shoes" | "gloves";

// type OnlyBallRacket = Extract<
//   GearUnion,
//   "ball" | "racket"
// >;


// // 7-masala
// type ColorUnion = "red" | "blue" | "green" | "yellow";

// type OnlyRedBlue = Extract<
//   ColorUnion,
//   "red" | "blue"
// >;


// // 8-masala
// type InstrumentUnion = "guitar" | "piano" | "violin" | "drum";

// type OnlyGuitarPiano = Extract<
//   InstrumentUnion,
//   "guitar" | "piano"
// >;


// // 9-masala
// type MovieUnion = "comedy" | "drama" | "action" | "sciFi";

// type OnlyComedyDrama = Extract<
//   MovieUnion,
//   "comedy" | "drama"
// >;


// // 10-masala
// type PetUnion = "cat" | "dog" | "bird" | "fish";

// type OnlyCatDog = Extract<
//   PetUnion,
//   "cat" | "dog"
// >;



// //Required

// // 1-masala
// type OptionalMenu = {
//   plov?: string;
//   shashlik?: string;
//   lagmon?: string;
// };

// type FullMenu = Required<OptionalMenu>;


// // 2-masala
// type OptionalCostume = {
//   mask?: string;
//   cape?: string;
//   boots?: string;
// };

// type CompleteCostume = Required<OptionalCostume>;


// // 3-masala
// type OptionalGarden = {
//   rose?: number;
//   tulip?: number;
//   sunflower?: number;
// };

// type FullGarden = Required<OptionalGarden>;


// // 4-masala
// type OptionalTravel = {
//   paris?: boolean;
//   tokyo?: boolean;
//   newYork?: boolean;
// };

// type CompleteTravel = Required<OptionalTravel>;


// // 5-masala
// type OptionalBooks = {
//   novel?: string;
//   poetry?: string;
//   biography?: string;
// };

// type FullBooks = Required<OptionalBooks>;


// // 6-masala
// type OptionalGear = {
//   ball?: string;
//   racket?: string;
//   shoes?: string;
// };

// type CompleteGear = Required<OptionalGear>;


// // 7-masala
// type OptionalPalette = {
//   red?: string;
//   blue?: string;
//   green?: string;
// };

// type FullPalette = Required<OptionalPalette>;


// // 8-masala
// type OptionalInstruments = {
//   guitar?: string;
//   piano?: string;
//   violin?: string;
// };

// type CompleteInstruments = Required<OptionalInstruments>;


// // 9-masala
// type OptionalMovies = {
//   comedy?: string;
//   drama?: string;
//   action?: string;
// };

// type FullMovies = Required<OptionalMovies>;


// // 10-masala
// type OptionalPets = {
//   cat?: string;
//   dog?: string;
//   bird?: string;
// };

// type FullPets = Required<OptionalPets>;


// //NonNullable


// // 1-masala
// type NullableFood = string | null | undefined;

// type SureFood = NonNullable<NullableFood>;


// // 2-masala
// type NullableCostume = string | null | undefined;

// type SureCostume = NonNullable<NullableCostume>;


// // 3-masala
// type NullableFlower = number | null | undefined;

// type SureFlower = NonNullable<NullableFlower>;


// // 4-masala
// type NullableTravel = boolean | null | undefined;

// type SureTravel = NonNullable<NullableTravel>;


// // 5-masala
// type NullableBook = string | null | undefined;

// type SureBook = NonNullable<NullableBook>;


// // 6-masala
// type NullableGear = string | null | undefined;

// type SureGear = NonNullable<NullableGear>;


// // 7-masala
// type NullableColor = string | null | undefined;

// type SureColor = NonNullable<NullableColor>;


// // 8-masala
// type NullableInstrument = string | null | undefined;

// type SureInstrument = NonNullable<NullableInstrument>;


// // 9-masala
// type NullableMovie = string | null | undefined;

// type SureMovie = NonNullable<NullableMovie>;


// // 10-masala
// type NullablePet = string | null | undefined;

// type SurePet = NonNullable<NullablePet>;
