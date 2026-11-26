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
    title: "Moreirense beat Amadora, then fall narrowly at Sporting",
    summary: "After winning 3-1 at Estoril, Moreirense beat Estrela da Amadora 2-1 at home on October 31 for back-to-back league wins. They then lost 1-0 at Sporting on November 7. Moreirense are 9th with 14 points after 11 games and host Santa Clara on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "casa-pia",
    title: "Casa Pia take a point at Alverca after Sporting defeat",
    summary: "Casa Pia lost 2-0 at home to Sporting on October 30, then drew 1-1 at Alverca on November 7. They are 16th with 8 points after 11 games, level on points with Marítimo, who have a game in hand. Next up is a home game against Braga on Monday, November 30.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "arouca",
    title: "Arouca's run of 1-0 wins ends at Famalicão",
    summary: "Arouca won three league games in a row, all 1-0: against Estrela da Amadora, at Alverca and against Nacional on November 1. The run ended with a 1-0 defeat at Famalicão on November 6. Arouca are 5th with 20 points after 11 games, level with Académico, and host Rio Ave on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "academico-viseu",
    title: "Académico follow Alvalade win with victory, then slip at Nacional",
    summary: "Académico de Viseu won 2-1 at Sporting on October 25 and followed it with a 2-1 home win over Rio Ave on November 1. They lost 1-0 at Nacional on November 8. Académico are 6th with 20 points after 11 games, level with Arouca, and host Alverca on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "alverca",
    title: "Alverca without a win in three after Casa Pia draw",
    summary: "Alverca lost 1-0 at home to Arouca and 1-0 at Benfica, then drew 1-1 with Casa Pia on November 7. That makes three league games without a win. Alverca are 11th with 12 points after 11 games and travel to Académico de Viseu on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "braga",
    title: "Braga bounce back with two wins and two clean sheets",
    summary: "After a 1-0 defeat at Nacional, Braga beat Famalicão 3-0 at home on November 1 and won 1-0 at Rio Ave on November 8. Braga are 8th with 17 points after 11 games and play at Casa Pia on Monday, November 30.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "estoril-praia",
    title: "Estoril still waiting for a first league win",
    summary: "Estoril lost 3-1 at home to Moreirense and 4-0 at Porto on October 31, and their game against Marítimo has been moved to January 4. They are bottom with 2 points from 10 games and are still without a league win this season. Estoril visit Gil Vicente on Sunday, November 29.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "estrela-amadora",
    title: "Amadora push Benfica but lose a third game in a row",
    summary: "Estrela da Amadora lost 2-0 at home to Casa Pia and 2-1 at Moreirense, then went down 3-2 at home to Benfica on November 8. That is three league defeats in a row. Amadora are 12th with 10 points after 11 games and visit Vitória SC on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "famalicao",
    title: "Famalicão end Arouca's winning run",
    summary: "Famalicão won 4-0 at Rio Ave on October 25 and lost 3-0 at Braga on November 1. They then beat Arouca 1-0 at home on November 6, ending Arouca's three-game winning run. Famalicão are 10th with 13 points after 11 games and visit Benfica on Monday, November 30.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "gil-vicente",
    title: "Gil Vicente win at Santa Clara to climb to 7th",
    summary: "Gil Vicente drew 0-0 with Vitória SC on November 2, then won 2-1 at 4th-placed Santa Clara on November 8. They are 7th with 18 points after 11 games and host bottom side Estoril on Sunday, November 29.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "maritimo",
    title: "Marítimo prepare for a Funchal derby against Nacional",
    summary: "Marítimo lost 5-0 at Vitória SC on October 23 and 2-0 at home to Santa Clara on November 1, and their game at Estoril has been moved to January 4. They are 15th with 8 points from 10 games. Marítimo host Nacional, their Funchal rivals, on Friday, November 27.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "nacional",
    title: "Nacional beat Académico ahead of the Funchal derby",
    summary: "Nacional have won two of their last three league games, both 1-0: against Braga on October 25 and against Académico de Viseu on November 8, with a 1-0 defeat at Arouca in between. They are 13th with 10 points after 11 games and visit Marítimo, their Funchal rivals, on Friday, November 27.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "rio-ave",
    title: "Rio Ave lose three in a row and drop to 17th",
    summary: "Rio Ave lost 4-0 at home to Famalicão, 2-1 at Académico de Viseu and 1-0 at home to Braga on November 8. They are 17th with 7 points after 11 games. Rio Ave visit 5th-placed Arouca on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "santa-clara",
    title: "Santa Clara stay 4th despite home defeat to Gil Vicente",
    summary: "Santa Clara won 2-0 at Marítimo on November 1 but lost 2-1 at home to Gil Vicente on November 8. They are still 4th with 21 points after 11 games, three points behind Sporting in 3rd. Santa Clara visit Moreirense on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "vitoria-sc",
    title: "Vitória SC run Porto close but lose 2-1",
    summary: "Vitória SC beat Marítimo 5-0 on October 23 and drew 0-0 at Gil Vicente on November 2. On November 8 they lost 2-1 at home to unbeaten leaders Porto. Vitória are 14th with 9 points after 11 games and host Estrela da Amadora on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "ado-den-haag",
    title: "ADO Den Haag stay 17th after a defeat at Ajax",
    summary: "ADO Den Haag lost 1-0 at PEC Zwolle on November 1, then beat Sparta Rotterdam 3-1 on November 7 under interim coach Levi Schwiebbe. They lost their game at Ajax on November 22 and are 17th with 9 points after 13 games. ADO host FC Utrecht on Sunday, November 29.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "az-alkmaar",
    title: "AZ win at Sparta and climb to 4th",
    summary: "AZ beat FC Groningen 4-3 on November 8 and won at Sparta Rotterdam on November 22. They are 4th with 26 points after 13 games, three behind leaders PSV, and visit PEC Zwolle on Sunday, November 29.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "excelsior",
    title: "Excelsior beat Feyenoord after the 9-0 defeat to Twente",
    summary: "Excelsior lost 9-0 at home to FC Twente on November 1 and 1-0 to Go Ahead Eagles a week later. They then beat Feyenoord on November 21 and are 13th with 14 points after 13 games. Excelsior host Telstar on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "fc-groningen",
    title: "Groningen lose to Heerenveen",
    summary: "FC Groningen lost 3-2 at home to Sparta Rotterdam on November 1 and 4-3 at AZ on November 8. They lost to Heerenveen on November 21 and are 10th with 15 points after 13 games. Groningen host Willem II on Friday, November 27.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "fc-twente",
    title: "Twente beat Willem II to move up to 3rd",
    summary: "FC Twente won 9-0 at Excelsior on November 1 and drew 2-2 at home with Ajax on November 8. They then beat Willem II on November 22 and are 3rd with 27 points after 13 games, two behind leaders PSV. Twente visit NEC on Sunday, November 29.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "fc-utrecht",
    title: "Utrecht lose again, to Cambuur",
    summary: "FC Utrecht lost 4-2 at Telstar on November 1 and 3-2 at home to NEC on November 8. They lost to Cambuur on November 21 and are 15th with 12 points after 13 games. Utrecht visit ADO Den Haag on Sunday, November 29.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "go-ahead-eagles",
    title: "Go Ahead Eagles lose to Fortuna Sittard",
    summary: "Go Ahead Eagles lost 4-0 at Cambuur on October 31 and won 1-0 at Excelsior on November 7. They lost to Fortuna Sittard on November 22 and are 9th with 17 points after 13 games. Go Ahead visit PSV on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "nec-nijmegen",
    title: "NEC lose to leaders PSV",
    summary: "NEC lost 1-0 at Heerenveen on October 31 and won 3-2 at FC Utrecht on November 8. They lost to league leaders PSV on November 21 and are 12th with 14 points after 13 games. NEC host FC Twente on Sunday, November 29.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "pec-zwolle",
    title: "PEC Zwolle win at Telstar under new coach Pastoor",
    summary: "PEC Zwolle drew 1-1 at Willem II on November 6, and on November 7 named Alex Pastoor as head coach. They then won at Telstar on November 21 and are 11th with 15 points after 13 games. PEC host AZ on Sunday, November 29.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "cambuur",
    title: "Cambuur beat Utrecht to reach 8th",
    summary: "Cambuur lost 5-2 at home to PSV on November 8, then beat FC Utrecht on November 21. They are 8th with 18 points after 13 games. Cambuur host Sparta Rotterdam on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "heerenveen",
    title: "Heerenveen win again at Groningen",
    summary: "Heerenveen beat Feyenoord 5-3 at home on November 8, then won at FC Groningen on November 21. They are 6th with 24 points after 13 games. Heerenveen visit Fortuna Sittard on Sunday, November 29.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "sparta-rotterdam",
    title: "Sparta fall to 14th after defeat to AZ",
    summary: "Sparta Rotterdam won 3-2 at FC Groningen on November 1 and lost 3-1 at ADO Den Haag on November 7. They lost at home to AZ on November 22 and are 14th with 12 points after 13 games. Sparta visit Cambuur on Saturday, November 28.",
    writtenAt: "2026-11-26",
  },
  {
    clubId: "willem-ii",
    title: "Willem II still without a win after Twente defeat",
    summary: "Willem II drew 1-1 at home with PEC Zwolle on November 6 and lost at FC Twente on November 22. They are bottom with 3 points and are still without a league win after 13 games. Willem II visit FC Groningen on Friday, November 27.",
    writtenAt: "2026-11-26",
  },
];
