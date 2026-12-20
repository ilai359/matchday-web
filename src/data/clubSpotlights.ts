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
    title: "Moreirense visit Nacional on Sunday",
    summary: "Moreirense drew 2-2 at home with Famalicão on December 13, ending a run of two defeats. They are 12th with 15 points after 14 games and visit Nacional on Sunday, December 20.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "casa-pia",
    title: "Casa Pia draw 1-1 at Arouca",
    summary: "Casa Pia drew 1-1 at Arouca on December 19, a point after the home defeat to Nacional. They are 16th with 11 points after 15 games and host Famalicão on Tuesday, December 29.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "arouca",
    title: "Arouca held 1-1 by Casa Pia",
    summary: "Arouca drew 1-1 at home with Casa Pia on December 19, a second draw in a row. They are 6th with 23 points after 15 games and visit Gil Vicente on Monday, December 28.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "academico-viseu",
    title: "Académico visit Braga on Tuesday",
    summary: "Académico de Viseu drew 1-1 at home with Arouca on December 11. They are 8th with 21 points after 14 games, level with Braga, and visit Braga on Tuesday, December 22.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "alverca",
    title: "Alverca beaten 1-0 at home by Gil Vicente",
    summary: "Alverca lost 1-0 at home to Gil Vicente on December 19, a second defeat in a row. They are 9th with 18 points after 15 games and visit Estoril on Wednesday, December 30.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "braga",
    title: "Braga beaten 3-2 at Benfica",
    summary: "Braga lost 3-2 at Benfica on December 14. They are 7th with 21 points after 14 games, level with Académico de Viseu, and host Académico on Tuesday, December 22.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "estoril-praia",
    title: "Estoril visit Sporting on Tuesday",
    summary: "Estoril beat Santa Clara 2-0 at home on December 12, their first league win of the season. They are still bottom with 6 points after 13 games, one game fewer than most of the table, and visit Sporting on Tuesday, December 22.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "estrela-amadora",
    title: "Amadora host Marítimo on Sunday",
    summary: "Estrela da Amadora lost 3-2 at leaders Porto on December 13. They are 13th with 14 points after 14 games and host Marítimo on Sunday, December 20.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "famalicao",
    title: "Famalicão host leaders Porto on Monday",
    summary: "Famalicão drew 2-2 at Moreirense on December 13. They are 10th with 17 points after 14 games and host leaders Porto on Monday, December 21.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "gil-vicente",
    title: "Gil Vicente win 1-0 at Alverca",
    summary: "Gil Vicente won 1-0 at Alverca on December 19, bouncing back from the 4-0 home defeat to Sporting. They move up to 5th with 24 points after 15 games and host Arouca on Monday, December 28.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "maritimo",
    title: "Marítimo visit Estrela da Amadora",
    summary: "Marítimo lost 2-1 at home to Rio Ave on December 12, a sixth league defeat in a row. They are 17th with 8 points after 13 games, one game fewer than most of the table, and visit Estrela da Amadora on Sunday, December 20.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "nacional",
    title: "Nacional host Moreirense on Sunday",
    summary: "Nacional won 1-0 at Casa Pia on December 13. They are 11th with 16 points after 14 games and host Moreirense on Sunday, December 20.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "rio-ave",
    title: "Rio Ave host Benfica on Monday",
    summary: "Rio Ave won 2-1 at Marítimo on December 12. They are 15th with 12 points after 14 games and host Benfica on Monday, December 21.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "santa-clara",
    title: "Santa Clara host Vitória SC on Sunday",
    summary: "Santa Clara lost 2-0 at Estoril on December 12. They are 4th with 25 points after 14 games and host Vitória SC on Sunday, December 20.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "vitoria-sc",
    title: "Vitória SC visit Santa Clara on Sunday",
    summary: "Vitória SC beat Alverca 2-1 at home on December 13. They are 14th with 14 points after 14 games, level with Estrela da Amadora, and visit Santa Clara on Sunday, December 20.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "ado-den-haag",
    title: "ADO visit NEC on Sunday",
    summary: "ADO Den Haag drew 0-0 at Willem II on December 13. They are 17th with 10 points after 15 games and visit NEC on Sunday, December 20, their last game before the winter break. The league restarts in January, when ADO host Telstar on Sunday, January 10.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "az-alkmaar",
    title: "AZ come from behind to win 3-1 at Excelsior",
    summary: "AZ won 3-1 at Excelsior on December 19 after going a goal down in the third minute, with goals from Bendegúz Kovács, Mees de Wit and Mexx Meerdink. It ended a run of three league games without a win. They have 30 points after 17 games, level with Twente, and after the winter break host Heerenveen on Saturday, January 9.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "excelsior",
    title: "Excelsior beaten 3-1 at home by AZ",
    summary: "Excelsior lost 3-1 at home to AZ on December 19 despite an early goal from Irakli Jegoian, ending a run of three league wins. They have 20 points after 16 games and, after the winter break, visit Sparta Rotterdam on Saturday, January 9.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "fc-groningen",
    title: "Groningen visit Cambuur on Sunday",
    summary: "Groningen beat Feyenoord 6-5 at home on December 13 in an 11-goal game. They have 20 points after 16 games and visit Cambuur on Sunday, December 20, their last game before the winter break.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "fc-twente",
    title: "Twente visit Feyenoord on Sunday",
    summary: "Twente are 4th with 30 points after 15 games, level with AZ, and visit Feyenoord on Sunday, December 20, their last game before the winter break. They restart at home to Fortuna Sittard on Friday, January 8.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "fc-utrecht",
    title: "Utrecht hold Heerenveen 0-0",
    summary: "Utrecht drew 0-0 at home with Heerenveen on December 19, a second clean sheet in a row after the 1-0 win over Fortuna Sittard. They have 19 points after 17 games and, after the winter break, play PEC Zwolle on Saturday, January 9.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "go-ahead-eagles",
    title: "Go Ahead Eagles host Ajax on Sunday",
    summary: "Go Ahead Eagles lost 3-0 at Heerenveen on December 12. They have 20 points after 16 games and host Ajax on Sunday, December 20, their last game before the winter break.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "nec-nijmegen",
    title: "NEC host ADO Den Haag on Sunday",
    summary: "NEC won 1-0 at AZ on December 13, a second win in a row. They have 20 points after 16 games and host ADO Den Haag on Sunday, December 20, their last game before the winter break.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "pec-zwolle",
    title: "PEC Zwolle visit leaders PSV",
    summary: "PEC Zwolle lost 2-0 at home to Excelsior on December 12, their first defeat under coach Alex Pastoor. They are 14th with 17 points after 16 games and visit leaders PSV on Sunday, December 20, their last game before the winter break.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "cambuur",
    title: "Cambuur host Groningen on Sunday",
    summary: "Cambuur lost 2-1 at Ajax on December 13. They have 19 points after 16 games and host Groningen on Sunday, December 20, their last game before the winter break.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "heerenveen",
    title: "Heerenveen's winning run ends at Utrecht",
    summary: "Heerenveen drew 0-0 at Utrecht on December 19, ending their club-record run of ten wins in a row in all competitions. They are 3rd with 34 points after 17 games and, after the winter break, visit AZ on Saturday, January 9.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "sparta-rotterdam",
    title: "Sparta come from behind to win at Fortuna",
    summary: "Sparta Rotterdam won 2-1 at Fortuna Sittard on December 19 after going a goal down. They move to 16 points after 16 games and, after the winter break, host Excelsior on Saturday, January 9.",
    writtenAt: "2026-12-20",
  },
  {
    clubId: "willem-ii",
    title: "Willem II beaten 2-0 at Telstar",
    summary: "Willem II lost 2-0 at Telstar on December 18 in their last game before the winter break. They are bottom with 8 points after 17 games and play Ajax on Saturday, January 9, when the league restarts.",
    writtenAt: "2026-12-20",
  },
];
