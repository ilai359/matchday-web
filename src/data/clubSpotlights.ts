export type ClubSpotlight = {
  clubId: string;
  title: string;
  summary: string;
  writtenAt: string;
};

// Short news updates for smaller clubs that don't get much regular news
// coverage elsewhere. Each one is about whatever matters most at the club
// that week (results, injuries, managers, transfers, cup runs, milestones),
// written only from facts found in reliable sources (club and league
// sites, national sports media) at the date in "writtenAt" - never
// invented. A club with nothing verifiable is left out rather than shown
// with an old update. Refreshed about every 3 days.
export const clubSpotlights: ClubSpotlight[] = [
  {
    clubId: "moreirense",
    title: "Moreirense beaten 4-2 at Alverca",
    summary: "Moreirense lost 4-2 at Alverca on December 7, a second defeat in a row after the 2-0 home loss to Santa Clara. They are 11th with 14 points after 13 games and host Famalicão on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "casa-pia",
    title: "Casa Pia draw 2-2 at Rio Ave",
    summary: "Casa Pia drew 2-2 at Rio Ave on December 6. They are 15th with 10 points after 13 games, one above Rio Ave, and host Nacional on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "arouca",
    title: "Arouca beaten 3-2 at Braga",
    summary: "Arouca lost 3-2 at Braga on December 5. They are 5th with 21 points after 13 games, level with Gil Vicente and Braga, and visit Académico de Viseu on Friday, December 11.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "academico-viseu",
    title: "Académico lose at Famalicão",
    summary: "Académico de Viseu lost 3-1 at Famalicão on December 6, their second defeat in a row after the home loss to Alverca. They are 8th with 20 points after 13 games and host Arouca on Friday, December 11.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "alverca",
    title: "Alverca beat Moreirense 4-2",
    summary: "Alverca beat Moreirense 4-2 at home on December 7, a second win in a row after the 2-1 win at Académico de Viseu. They move up to 9th with 18 points after 13 games and visit Vitória SC on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "braga",
    title: "Braga edge Arouca in a five-goal game",
    summary: "Braga beat Arouca 3-2 at home on December 5. They are 7th with 21 points after 13 games, level with Arouca and Gil Vicente, and visit Benfica on Monday, December 14.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "estoril-praia",
    title: "Estoril hold Vitória SC to a goalless draw",
    summary: "Estoril drew 0-0 at home with Vitória SC on December 6. They are bottom with 3 points from 12 games and are still looking for their first league win. Next they host Santa Clara on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "estrela-amadora",
    title: "Amadora beat Gil Vicente",
    summary: "Estrela da Amadora beat Gil Vicente 1-0 at home on December 6. They are 12th with 14 points after 13 games and visit leaders Porto on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "famalicao",
    title: "Famalicão beat Académico 3-1",
    summary: "Famalicão beat Académico de Viseu 3-1 at home on December 6, bouncing back from the 4-0 defeat at Benfica. They are 10th with 16 points after 13 games and visit Moreirense on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "gil-vicente",
    title: "Gil Vicente beaten at Amadora",
    summary: "Gil Vicente lost 1-0 at Estrela da Amadora on December 6. They are 6th with 21 points after 13 games, level with Arouca and Braga, and host Sporting on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "maritimo",
    title: "Marítimo lose 3-2 at Sporting",
    summary: "Marítimo lost 3-2 at Sporting on December 4, a fifth league defeat in a row. They are 17th with 8 points after 12 games, one game fewer than most of the table, and host Rio Ave on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "nacional",
    title: "Nacional beaten 4-0 by Benfica",
    summary: "Nacional lost 4-0 at home to Benfica on December 5. They are 13th with 13 points after 13 games and visit Casa Pia on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "rio-ave",
    title: "Rio Ave draw 2-2 with Casa Pia",
    summary: "Rio Ave drew 2-2 at home with Casa Pia on December 6. They are 16th with 9 points after 13 games, one behind Casa Pia, and visit Marítimo on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "santa-clara",
    title: "Santa Clara hold leaders Porto 2-2",
    summary: "Santa Clara drew 2-2 at home with leaders Porto on December 5. They are 4th with 25 points after 13 games and visit Estoril on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "vitoria-sc",
    title: "Vitória SC draw at Estoril",
    summary: "Vitória SC drew 0-0 at Estoril on December 6. They are 14th with 11 points after 13 games and host Alverca on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "ado-den-haag",
    title: "ADO's game with Excelsior called off",
    summary: "ADO Den Haag's home game with Excelsior on December 6 was called off after several Excelsior players fell ill with a virus; a new date has not been set. ADO are 17th with 9 points after 14 games and visit Willem II on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "az-alkmaar",
    title: "AZ beaten at home by leaders PSV",
    summary: "AZ lost 2-1 at home to leaders PSV on December 5. They are 5th with 27 points after 15 games and host NEC on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "excelsior",
    title: "Excelsior's trip to ADO postponed by illness",
    summary: "Excelsior's game at ADO Den Haag on December 6 was called off after several of their players fell ill with a contagious virus; a new date will follow. They are 13th with 17 points after 14 games and visit PEC Zwolle on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "fc-groningen",
    title: "Groningen draw at Telstar",
    summary: "Groningen drew 1-1 at Telstar on December 4, a second draw in a row. They are 10th with 17 points after 15 games and host Feyenoord on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "fc-twente",
    title: "Twente lose a wild game at Go Ahead Eagles",
    summary: "Twente lost 3-2 at Go Ahead Eagles on December 6, conceding the winner in the 86th minute of a game briefly stopped for fireworks. They drop to 3rd with 30 points after 15 games, level with Heerenveen. Their home game with Sparta has been moved from December 12 to February, so they next play at Feyenoord on Sunday, December 20.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "fc-utrecht",
    title: "Utrecht beaten 4-0 at Ajax",
    summary: "Utrecht lost 4-0 at Ajax on December 6. They are 14th with 15 points after 15 games and host Fortuna Sittard on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "go-ahead-eagles",
    title: "Go Ahead Eagles beat Twente 3-2",
    summary: "Go Ahead Eagles beat Twente 3-2 at home on December 6, with substitute Robbin Weijenberg scoring the winner in the 86th minute. They move up to 8th with 20 points after 15 games and visit Heerenveen on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "nec-nijmegen",
    title: "NEC win 3-0 at Sparta",
    summary: "NEC won 3-0 at Sparta Rotterdam on December 5, ending a run of two defeats. They are 11th with 17 points after 15 games and visit AZ on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "pec-zwolle",
    title: "PEC Zwolle draw at Fortuna Sittard",
    summary: "PEC Zwolle drew 0-0 at Fortuna Sittard on December 5, a second draw in a row. They are 12th with 17 points after 15 games and host Excelsior on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "cambuur",
    title: "Cambuur lose late at Heerenveen",
    summary: "Cambuur led at Heerenveen through Rafik El Arguioui but lost 2-1 on December 6 to two late goals. They are 9th with 19 points after 15 games and visit Ajax on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "heerenveen",
    title: "Heerenveen set a club record with a seventh straight win",
    summary: "Heerenveen came from behind to beat Cambuur 2-1 on December 6, their seventh league win in a row, a new club record. They are 4th with 30 points after 15 games, level with Twente, and host Go Ahead Eagles on Saturday, December 12.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "sparta-rotterdam",
    title: "Sparta beaten 3-0 at home by NEC",
    summary: "Sparta Rotterdam lost 3-0 at home to NEC on December 5. They are 15th with 13 points after 15 games. Their trip to Twente, first set for December 12, has been moved to February, so they next visit Fortuna Sittard on Saturday, December 19.",
    writtenAt: "2026-12-09",
  },
  {
    clubId: "willem-ii",
    title: "Willem II beat Feyenoord for their first win",
    summary: "Willem II beat Feyenoord 1-0 at home on December 5 with a goal from Devin Haen, their first league win of the season. They are still bottom with 7 points after 15 games and host ADO Den Haag on Sunday, December 13.",
    writtenAt: "2026-12-09",
  },
];
