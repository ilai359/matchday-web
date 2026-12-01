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
    title: "Moreirense beaten at home by Santa Clara",
    summary: "Moreirense lost 2-0 at home to Santa Clara on November 28. They are 10th with 14 points after 12 games and travel to Alverca on Monday, December 7.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "casa-pia",
    title: "Casa Pia hold Braga to a draw",
    summary: "Casa Pia drew 1-1 at home with Braga on November 30. They are 15th with 9 points after 12 games, one point above Marítimo (a game fewer) and Rio Ave. Next is a trip to Rio Ave on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "arouca",
    title: "Arouca held to a goalless draw by Rio Ave",
    summary: "Arouca drew 0-0 at home with Rio Ave on November 28. They are 6th with 21 points after 12 games, level with Gil Vicente, and play at Braga on Saturday, December 5.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "academico-viseu",
    title: "Académico lose to Alverca at home",
    summary: "Académico de Viseu lost 2-1 at home to Alverca on November 28. They are 7th with 20 points after 12 games and travel to Famalicão on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "alverca",
    title: "Alverca win at Académico to end a winless run",
    summary: "Alverca won 2-1 at Académico de Viseu on November 28, their first league win after three games without one. They are 9th with 15 points after 12 games and host Moreirense on Monday, December 7.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "braga",
    title: "Braga draw at Casa Pia",
    summary: "Braga drew 1-1 at Casa Pia on November 30. They are 8th with 18 points after 12 games and host Arouca on Saturday, December 5.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "estoril-praia",
    title: "Estoril beaten 4-1 at Gil Vicente",
    summary: "Estoril lost 4-1 at Gil Vicente on November 29. They are bottom with 2 points from 11 games and are still without a league win this season. Next is a home game against Vitória SC on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "estrela-amadora",
    title: "Amadora draw at Vitória SC",
    summary: "Estrela da Amadora drew 1-1 at Vitória SC on November 28. They are 13th with 11 points after 12 games and host Gil Vicente on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "famalicao",
    title: "Famalicão heavily beaten at Benfica",
    summary: "Famalicão lost 4-0 at Benfica on November 30. They are 11th with 13 points after 12 games and host Académico de Viseu on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "gil-vicente",
    title: "Gil Vicente beat Estoril 4-1 to move up to 5th",
    summary: "Gil Vicente won 4-1 at home against Estoril on November 29. They are 5th with 21 points after 12 games and play at Estrela da Amadora on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "maritimo",
    title: "Marítimo lose the Funchal derby to Nacional",
    summary: "Marítimo lost 2-1 to Nacional in the Funchal derby on November 27. They are 16th with 8 points after 11 games, one game fewer than most of the table, and visit Sporting on Friday, December 4.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "nacional",
    title: "Nacional win the Funchal derby against Marítimo",
    summary: "Nacional beat Marítimo 2-1 in the Funchal derby on November 27. They are 12th with 13 points after 12 games and host Benfica on Saturday, December 5.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "rio-ave",
    title: "Rio Ave take a point at Arouca",
    summary: "Rio Ave drew 0-0 at Arouca on November 28. They are 17th with 8 points after 12 games and host Casa Pia on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "santa-clara",
    title: "Santa Clara win at Moreirense and stay 4th",
    summary: "Santa Clara won 2-0 at Moreirense on November 28. They are 4th with 24 points after 12 games, level with Sporting, and host leaders Porto on Saturday, December 5.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "vitoria-sc",
    title: "Vitória SC draw with Amadora",
    summary: "Vitória SC drew 1-1 at home with Estrela da Amadora on November 28. They are 14th with 10 points after 12 games and visit Estoril on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "ado-den-haag",
    title: "ADO Den Haag lose a seven-goal game to Utrecht",
    summary: "ADO Den Haag lost 4-3 at home to Utrecht on November 29. They are 17th with 9 points after 14 games and host Excelsior on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "az-alkmaar",
    title: "AZ draw at PEC Zwolle",
    summary: "AZ drew 1-1 at PEC Zwolle on November 29, after winning 5-1 at Sparta a week earlier. They are 4th with 27 points after 14 games, level with Heerenveen, and host leaders PSV on Saturday, December 5.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "excelsior",
    title: "Excelsior edge Telstar",
    summary: "Excelsior beat Telstar 1-0 at home on November 28. They are 10th with 17 points after 14 games and visit ADO Den Haag on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "fc-groningen",
    title: "Groningen draw with bottom side Willem II",
    summary: "Groningen drew 1-1 at home with Willem II on November 27. They are 11th with 16 points after 14 games and visit Telstar on Friday, December 4.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "fc-twente",
    title: "Twente win at NEC to go second",
    summary: "Twente won 1-0 at NEC on November 29, a week after beating Willem II 2-1. They are 2nd with 30 points after 14 games, two behind PSV, and visit Go Ahead Eagles on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "fc-utrecht",
    title: "Utrecht win a seven-goal game at ADO",
    summary: "Utrecht won 4-3 at ADO Den Haag on November 29, after losing 3-2 at Cambuur a week earlier. They are 13th with 15 points after 14 games and visit Ajax on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "go-ahead-eagles",
    title: "Go Ahead Eagles hammered 4-0 by PSV",
    summary: "Go Ahead Eagles lost 4-0 at PSV on November 28. They are 9th with 17 points after 14 games and host Twente on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "nec-nijmegen",
    title: "NEC lose 1-0 at home to Twente",
    summary: "NEC lost 1-0 at home to Twente on November 29, a week after a 4-1 defeat at PSV. They are 14th with 14 points after 14 games and visit Sparta Rotterdam on Saturday, December 5.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "pec-zwolle",
    title: "PEC Zwolle hold AZ to a draw",
    summary: "PEC Zwolle drew 1-1 at home with AZ on November 29, a week after winning 3-1 at Telstar. They are 12th with 16 points after 14 games and visit Fortuna Sittard on Saturday, December 5.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "cambuur",
    title: "Cambuur draw 2-2 with Sparta",
    summary: "Cambuur drew 2-2 at home with Sparta Rotterdam on November 28, a week after winning 3-2 at Utrecht. They are 8th with 19 points after 14 games and visit Heerenveen on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "heerenveen",
    title: "Heerenveen win at Fortuna Sittard",
    summary: "Heerenveen won 2-1 at Fortuna Sittard on November 29, a week after beating Groningen 3-1. They are 5th with 27 points after 14 games, level with AZ, and host Cambuur on Sunday, December 6.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "sparta-rotterdam",
    title: "Sparta draw with Cambuur after the AZ defeat",
    summary: "Sparta Rotterdam drew 2-2 at Cambuur on November 28, a week after a 5-1 home defeat to AZ. They are 15th with 13 points after 14 games and host NEC on Saturday, December 5.",
    writtenAt: "2026-12-01",
  },
  {
    clubId: "willem-ii",
    title: "Willem II still without a win after a draw at Groningen",
    summary: "Willem II drew 1-1 at Groningen on November 27. They are bottom with 4 points after 14 games, all from draws, and have not yet won this season. Next is a home game against Feyenoord on Saturday, December 5.",
    writtenAt: "2026-12-01",
  },
];
