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
    title: "Moreirense draw 2-2 with Famalicão",
    summary: "Moreirense drew 2-2 at home with Famalicão on December 13, ending a run of two defeats. They are 12th with 15 points after 14 games and visit Nacional on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "casa-pia",
    title: "Casa Pia beaten at home by Nacional",
    summary: "Casa Pia lost 1-0 at home to Nacional on December 13. They are 16th with 10 points after 14 games and visit Arouca on Saturday, December 19.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "arouca",
    title: "Arouca draw 1-1 at Académico",
    summary: "Arouca drew 1-1 at Académico de Viseu on December 11. They are 5th with 22 points after 14 games and host Casa Pia on Saturday, December 19.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "academico-viseu",
    title: "Académico hold Arouca 1-1",
    summary: "Académico de Viseu drew 1-1 at home with Arouca on December 11, ending a run of two defeats. They are 8th with 21 points after 14 games and visit Braga on Tuesday, December 22.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "alverca",
    title: "Alverca beaten 2-1 at Vitória SC",
    summary: "Alverca lost 2-1 at Vitória SC on December 13, ending a run of two wins. They are 9th with 18 points after 14 games and host Gil Vicente on Saturday, December 19.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "braga",
    title: "Braga visit Benfica on Monday",
    summary: "Braga are 6th with 21 points after 13 games, one game fewer than most of the table, after the 3-2 home win over Arouca on December 5. They visit Benfica on Monday, December 14, then host Académico de Viseu on Tuesday, December 22.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "estoril-praia",
    title: "Estoril beat Santa Clara for their first win",
    summary: "Estoril beat Santa Clara 2-0 at home on December 12, their first league win of the season. They are still bottom with 6 points after 13 games and visit Sporting on Tuesday, December 22.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "estrela-amadora",
    title: "Amadora beaten 3-2 at leaders Porto",
    summary: "Estrela da Amadora lost 3-2 at leaders Porto on December 13. They are 13th with 14 points after 14 games and host Marítimo on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "famalicao",
    title: "Famalicão draw 2-2 at Moreirense",
    summary: "Famalicão drew 2-2 at Moreirense on December 13. They are 10th with 17 points after 14 games and host leaders Porto on Monday, December 21.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "gil-vicente",
    title: "Gil Vicente beaten 4-0 by Sporting",
    summary: "Gil Vicente lost 4-0 at home to Sporting on December 12, a second defeat in a row. They are 7th with 21 points after 14 games and visit Alverca on Saturday, December 19.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "maritimo",
    title: "Marítimo lose 2-1 to Rio Ave",
    summary: "Marítimo lost 2-1 at home to Rio Ave on December 12, a sixth league defeat in a row. They are 17th with 8 points after 13 games, one game fewer than most of the table, and visit Estrela da Amadora on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "nacional",
    title: "Nacional win 1-0 at Casa Pia",
    summary: "Nacional won 1-0 at Casa Pia on December 13, bouncing back from the 4-0 home defeat to Benfica. They are 11th with 16 points after 14 games and host Moreirense on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "rio-ave",
    title: "Rio Ave win 2-1 at Marítimo",
    summary: "Rio Ave won 2-1 at Marítimo on December 12. They move up to 15th with 12 points after 14 games and host Benfica on Monday, December 21.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "santa-clara",
    title: "Santa Clara beaten 2-0 at Estoril",
    summary: "Santa Clara lost 2-0 at bottom side Estoril on December 12. They stay 4th with 25 points after 14 games and host Vitória SC on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "vitoria-sc",
    title: "Vitória SC beat Alverca 2-1",
    summary: "Vitória SC beat Alverca 2-1 at home on December 13. They are 14th with 14 points after 14 games, level with Estrela da Amadora, and visit Santa Clara on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "ado-den-haag",
    title: "ADO draw 0-0 at Willem II",
    summary: "ADO Den Haag drew 0-0 at bottom side Willem II on December 13. They are 17th with 10 points after 15 games, and their postponed home game with Excelsior still needs a new date. Next they visit NEC on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "az-alkmaar",
    title: "AZ beaten 1-0 at home by NEC",
    summary: "AZ lost 1-0 at home to NEC on December 13, a second home defeat in a row after the loss to PSV. They are 5th with 27 points after 16 games and visit Excelsior on Saturday, December 19.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "excelsior",
    title: "Excelsior win 2-0 at PEC Zwolle",
    summary: "Excelsior won 2-0 at PEC Zwolle on December 12 in their first game since a virus outbreak, with goals from Aymen Sliti and Mario Domínguez in the first 23 minutes. They move up to 8th with 20 points after 15 games and host AZ on Saturday, December 19.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "fc-groningen",
    title: "Groningen beat Feyenoord 6-5",
    summary: "Groningen beat Feyenoord 6-5 at home on December 13 in an 11-goal game, with Willumsson scoring twice. They move up to 9th with 20 points after 16 games and visit Cambuur on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "fc-twente",
    title: "Twente next play at Feyenoord",
    summary: "Twente did not play this weekend after their home game with Sparta was moved to February. They are 4th with 30 points after 15 games and visit Feyenoord on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "fc-utrecht",
    title: "Utrecht beat Fortuna Sittard 1-0",
    summary: "Utrecht beat Fortuna Sittard 1-0 at home on December 12 with an early goal from Yoann Cathline, their first clean sheet of the season. They are 13th with 18 points after 16 games and host Heerenveen on Saturday, December 19.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "go-ahead-eagles",
    title: "Go Ahead Eagles beaten 3-0 at Heerenveen",
    summary: "Go Ahead Eagles lost 3-0 at Heerenveen on December 12. They are 11th with 20 points after 16 games and host Ajax on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "nec-nijmegen",
    title: "NEC win 1-0 at AZ",
    summary: "NEC won 1-0 at AZ on December 13 with a goal from Bryan Linssen, a second win in a row. They are 10th with 20 points after 16 games and host ADO Den Haag on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "pec-zwolle",
    title: "PEC Zwolle beaten at home by Excelsior",
    summary: "PEC Zwolle lost 2-0 at home to Excelsior on December 12, their first defeat under coach Alex Pastoor after five league games unbeaten. They are 14th with 17 points after 16 games and visit leaders PSV on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "cambuur",
    title: "Cambuur beaten 2-1 at Ajax",
    summary: "Cambuur lost 2-1 at Ajax on December 13. They are 12th with 19 points after 16 games and host Groningen on Sunday, December 20.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "heerenveen",
    title: "Heerenveen win again for a club-record run",
    summary: "Heerenveen beat Go Ahead Eagles 3-0 on December 12, their tenth win in a row in all competitions, a club record. They are 3rd with 33 points after 16 games and visit Utrecht on Saturday, December 19.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "sparta-rotterdam",
    title: "Sparta next visit Fortuna Sittard",
    summary: "Sparta Rotterdam did not play this weekend after their trip to Twente was moved to February. They are 15th with 13 points after 15 games and visit Fortuna Sittard on Saturday, December 19.",
    writtenAt: "2026-12-14",
  },
  {
    clubId: "willem-ii",
    title: "Willem II draw 0-0 with ADO",
    summary: "Willem II drew 0-0 at home with ADO Den Haag on December 13, unbeaten in two after the win over Feyenoord. They are still bottom with 8 points after 16 games and visit Telstar on Friday, December 18.",
    writtenAt: "2026-12-14",
  },
];
