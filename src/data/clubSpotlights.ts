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
    title: "Moreirense draw 1-1 at Nacional",
    summary: "Moreirense drew 1-1 at Nacional on December 20, a second draw in a row. They are 12th with 16 points after 15 games and host Académico de Viseu on Sunday, January 3.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "casa-pia",
    title: "Casa Pia host Famalicão on Tuesday",
    summary: "Casa Pia drew 1-1 at Arouca on December 19, a point after the home defeat to Nacional. They are 16th with 11 points after 15 games and host Famalicão on Tuesday, December 29.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "arouca",
    title: "Arouca visit Gil Vicente on Monday",
    summary: "Arouca drew 1-1 at home with Casa Pia on December 19, a second draw in a row. They are 7th with 23 points after 15 games, one point behind Gil Vicente, who they visit on Monday, December 28.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "academico-viseu",
    title: "Académico beaten 3-2 by late Braga penalty",
    summary: "Académico de Viseu lost 3-2 at Braga on December 22. André Clóvis made it 2-2 around the 90th minute, but Braga won it with a late penalty. They are 8th with 21 points after 15 games and visit Moreirense on Sunday, January 3.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "alverca",
    title: "Alverca visit Estoril on Wednesday",
    summary: "Alverca lost 1-0 at home to Gil Vicente on December 19, a second defeat in a row. They are 9th with 18 points after 15 games and visit bottom side Estoril on Wednesday, December 30.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "braga",
    title: "Late Horta penalty wins it for Braga",
    summary: "Braga beat Académico de Viseu 3-2 at home on December 22, with Ricardo Horta scoring the winner from a late penalty. They are 6th with 24 points after 15 games, level with Gil Vicente, and visit Marítimo on Monday, December 28.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "estoril-praia",
    title: "Estoril beaten 3-1 at Sporting",
    summary: "Estoril lost 3-1 at Sporting on December 22. They are bottom with 6 points after 14 games, one game fewer than most of the table, and host Alverca on Wednesday, December 30. The postponed home game against Marítimo follows on Monday, January 4.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "estrela-amadora",
    title: "Amadora held 1-1 at home by Marítimo",
    summary: "Estrela da Amadora drew 1-1 at home with Marítimo on December 20, coming from behind through Antonetti early in the second half. They are 13th with 15 points after 15 games and visit Santa Clara on Sunday, December 27.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "famalicao",
    title: "Aranda hat-trick not enough against Porto",
    summary: "Famalicão lost 4-3 at home to leaders Porto on December 21, despite a hat-trick from Óscar Aranda that brought them level at 3-3. They are 10th with 17 points after 15 games and visit Casa Pia on Tuesday, December 29.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "gil-vicente",
    title: "Gil Vicente host Arouca on Monday",
    summary: "Gil Vicente won 1-0 at Alverca on December 19, bouncing back from the 4-0 home defeat to Sporting. They are 5th with 24 points after 15 games, level with Braga, and host Arouca on Monday, December 28.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "maritimo",
    title: "Marítimo end their losing run at Amadora",
    summary: "Marítimo drew 1-1 at Estrela da Amadora on December 20, ending a run of six league defeats in a row. They are 17th with 9 points after 14 games, one game fewer than most of the table, and host Braga on Monday, December 28.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "nacional",
    title: "Nacional visit leaders Porto on Monday",
    summary: "Nacional drew 1-1 at home with Moreirense on December 20. They are 11th with 17 points after 15 games, level with Famalicão, and visit leaders Porto on Monday, December 28.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "rio-ave",
    title: "Rio Ave beaten 5-2 at home by Benfica",
    summary: "Rio Ave lost 5-2 at home to Benfica on December 21. They are 15th with 12 points after 15 games, one point above Casa Pia, and visit Vitória SC on Sunday, January 3.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "santa-clara",
    title: "Santa Clara held 1-1 by Vitória SC",
    summary: "Santa Clara drew 1-1 at home with Vitória SC on December 20. They are 4th with 26 points after 15 games, two points ahead of Gil Vicente and Braga, and host Estrela da Amadora on Sunday, December 27.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "vitoria-sc",
    title: "Vitória SC draw 1-1 at Santa Clara",
    summary: "Vitória SC drew 1-1 at 4th-placed Santa Clara on December 20. They are 14th with 15 points after 15 games, level with Estrela da Amadora, and host Rio Ave on Sunday, January 3.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "ado-den-haag",
    title: "Ten-man ADO beaten 3-0 at NEC",
    summary: "ADO Den Haag lost 3-0 at NEC on December 20 after playing most of the game with ten men. They are 17th with 10 points after 16 games and, after the winter break, host Telstar on Sunday, January 10. The postponed home game against Excelsior is now set for Friday, February 5.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "az-alkmaar",
    title: "AZ go into the winter break in 5th",
    summary: "AZ won 3-1 at Excelsior on December 19, ending a run of three league games without a win. They are 5th with 30 points after 17 games. After the winter break they host Heerenveen on Saturday, January 9, then Utrecht in the KNVB Cup on Tuesday, January 12.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "excelsior",
    title: "Excelsior restart at Sparta in January",
    summary: "Excelsior lost 3-1 at home to AZ on December 19, ending a run of three league wins. They are 11th with 20 points after 16 games and, after the winter break, visit Sparta Rotterdam on Saturday, January 9. Their postponed game at ADO Den Haag is now set for Friday, February 5.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "fc-groningen",
    title: "Groningen come from behind to win at Cambuur",
    summary: "Groningen won 2-1 at Cambuur on December 20 after going a goal down, with Van Bergen heading in the winner in the 81st minute. They are 9th with 23 points after 17 games, level with NEC, and after the winter break host Go Ahead Eagles on Sunday, January 10.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "fc-twente",
    title: "Twente come from behind to win 4-1 at Feyenoord",
    summary: "Twente won 4-1 at Feyenoord on December 20, scoring four times in the second half after trailing at the break. They are 4th with 33 points after 16 games, one point behind Heerenveen with a game in hand, and restart at home to Fortuna Sittard on Friday, January 8.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "fc-utrecht",
    title: "Utrecht visit PEC Zwolle after the break",
    summary: "Utrecht drew 0-0 at home with Heerenveen on December 19, a second league clean sheet in a row. They are 13th with 19 points after 17 games. After the winter break they visit PEC Zwolle on Saturday, January 9, then AZ in the KNVB Cup on Tuesday, January 12.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "go-ahead-eagles",
    title: "Go Ahead Eagles hold Ajax 0-0",
    summary: "Go Ahead Eagles drew 0-0 at home with 2nd-placed Ajax on December 20. They are 10th with 21 points after 17 games and, after the winter break, visit Groningen on Sunday, January 10, before hosting NAC Breda in the KNVB Cup on Thursday, January 14.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "nec-nijmegen",
    title: "NEC beat ADO 3-0 for first home league win",
    summary: "NEC beat ADO Den Haag 3-0 on December 20, their first home league win of the season and a third league win in a row. They are 8th with 23 points after 17 games and, after the winter break, host Cambuur on Sunday, January 10.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "pec-zwolle",
    title: "PEC Zwolle beaten 1-0 at leaders PSV",
    summary: "PEC Zwolle lost 1-0 at leaders PSV on December 20 to a second-half header. They are 14th with 17 points after 17 games and, after the winter break, host Utrecht on Saturday, January 9.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "cambuur",
    title: "Cambuur beaten 2-1 at home by Groningen",
    summary: "Cambuur lost 2-1 at home to Groningen on December 20 after taking the lead, a third league defeat in a row. They are 12th with 19 points after 17 games. After the winter break they visit NEC on Sunday, January 10, then host Purmersteijn in the KNVB Cup on Wednesday, January 13.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "heerenveen",
    title: "Heerenveen go into the winter break in 3rd",
    summary: "Heerenveen drew 0-0 at Utrecht on December 19, ending their club-record run of ten wins in a row in all competitions. They are 3rd with 34 points after 17 games. After the winter break they visit AZ on Saturday, January 9, then host NEC in the KNVB Cup on Wednesday, January 13.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "sparta-rotterdam",
    title: "Sparta host Excelsior after the break",
    summary: "Sparta Rotterdam won 2-1 at Fortuna Sittard on December 19 after going a goal down. They are 15th with 16 points after 16 games and, after the winter break, host Excelsior on Saturday, January 9.",
    writtenAt: "2026-12-23",
  },
  {
    clubId: "willem-ii",
    title: "Willem II bottom at the winter break",
    summary: "Willem II lost 2-0 at Telstar on December 18. They are bottom with 8 points after 17 games. After the winter break they host Ajax on Saturday, January 9, then visit Almere City in the KNVB Cup on Tuesday, January 12.",
    writtenAt: "2026-12-23",
  },
];
