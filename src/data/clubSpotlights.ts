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
    title: "Moreirense open training to fans on January 1",
    summary: "Moreirense will start the new year with an open training session for fans on January 1. They are 12th with 16 points after 15 games and without a win in five league games. They host Académico de Viseu on Sunday, January 3.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "casa-pia",
    title: "Casa Pia look to fix home form",
    summary: "Casa Pia host Famalicão on Tuesday, December 29, with only one point from seven home league games this season. Goalkeeper André Gomes is back in the squad. They are 16th with 11 points after 15 games and have not won in the league since October 24.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "arouca",
    title: "Arouca bring strong record to Gil Vicente",
    summary: "Arouca visit Gil Vicente on Monday, December 28, unbeaten in their last 19 meetings with them. Pedro Santos and Puche are expected to miss out and captain Tiago Esgaio is a doubt. Arouca went into the round in 7th with 23 points, one behind their hosts.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "academico-viseu",
    title: "Viseu coach banned for Moreirense trip",
    summary: "Académico de Viseu coach Bruno Pinheiro has a one-match ban after his red card at Braga and will miss the trip to Moreirense on Sunday, January 3. Defender Hugo Gambor needs knee surgery and faces a long absence. Viseu are 8th with 21 points after 15 games.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "alverca",
    title: "Alverca without Davy Gui at Estoril",
    summary: "Alverca visit bottom side Estoril on Wednesday, December 30, without the suspended Davy Gui. Rayan Lucas is expected to replace him, in what would be his first start since October 24. Alverca have lost their last two league games and have 18 points after 15 games.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "braga",
    title: "Braga visit Marítimo in Monday's early game",
    summary: "Braga visit Marítimo on Monday, December 28, with coach Franclim Carvalho warning his team not to give anything away. They went into the round in 6th with 24 points, now five behind Santa Clara in 4th. A Taça de Portugal trip to Gil Vicente follows on Sunday, January 3.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "estoril-praia",
    title: "Sintes set to replace Ferro for Estoril",
    summary: "Estoril host Alverca on Wednesday, December 30, and Xavi Sintes is expected to replace the suspended Ferro in defence. They are bottom with 6 points after 14 games. Yanis Begraoui, back from a muscle injury, has five of their nine league goals.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "estrela-amadora",
    title: "Amadora turn to cup after heavy defeat",
    summary: "Estrela da Amadora lost 4-0 at Santa Clara on December 27 and are 14th with 15 points after 16 games. They are without a win in three league games. Next is a Taça de Portugal last-16 tie at Felgueiras on Thursday, December 31.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "famalicao",
    title: "Famalicão likely without Meyer at Casa Pia",
    summary: "Famalicão visit Casa Pia on Tuesday, December 29. Leny Meyer is likely out with a muscle problem, and Finn van Breemen has missed the last two games with an ankle injury. They have two away league wins this season and are 10th with 17 points after 15 games.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "gil-vicente",
    title: "Gil Vicente try to end long wait against Arouca",
    summary: "Gil Vicente host Arouca on Monday, December 28, without a win in their last 19 meetings. Ricardo Esgaio is back from a ban, Elimbi and Tchaptchet are out and Espigares is a major doubt. They went into the round in 5th with 24 points, one ahead of Arouca.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "maritimo",
    title: "Marítimo want to turn displays into wins",
    summary: "Marítimo host Braga on Monday, December 28, with coach João Pereira wanting to turn good displays into wins. They have not won in the league since August 16 and went into the round in 17th with 9 points from 14 games.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "nacional",
    title: "Baeza available for Nacional at Porto",
    summary: "Nacional visit unbeaten leaders Porto on Monday, December 28, with midfielder Miguel Baeza available again. Porto have won every home league game this season. Nacional went into the round in 11th with 17 points, level with Famalicão.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "rio-ave",
    title: "Goalkeeper Miszta close to Rio Ave return",
    summary: "Rio Ave goalkeeper Miszta has recovered from back surgery and has played two under-23 games. He has not played for the first team since May, and Van der Gouw is now first choice. Rio Ave are 15th with 12 points after 15 games and visit Vitória SC on Sunday, January 3.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "santa-clara",
    title: "Santa Clara end the year with 4-0 win",
    summary: "Santa Clara beat Estrela da Amadora 4-0 on December 27, with goals from Pedro Ferreira, Luís Fernando and Pedro Pacheco plus an own goal. It ended a run of three league games without a win. They are 4th with 29 points after 16 games and visit Sporting on Saturday, January 2.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "vitoria-sc",
    title: "Jakupovic could start for Vitória SC",
    summary: "Striker Arnel Jakupovic could start for Vitória SC at home to Rio Ave on Sunday, January 3, after setting up the goal in the 1-1 draw at Santa Clara. Vitória are unbeaten in two games since coach Álvaro Pacheco returned and have 15 points after 15 games. Captain Samu is suspended.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "ado-den-haag",
    title: "ADO can sign players from January 4",
    summary: "ADO Den Haag can add players when the Dutch transfer window opens on January 4, with coach Maurice Steijn wanting reinforcements in every line. They are 17th with 10 points after 16 games, four points behind Telstar, who they host on Sunday, January 10.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "az-alkmaar",
    title: "AZ hope to have midfielders back",
    summary: "AZ midfielders Kees Smit and Stije Resink are expected back from injury after the winter break, though Resink's fitness is still uncertain. AZ are 5th with 30 points after 17 games, four points behind Heerenveen, who they host on Saturday, January 9.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "excelsior",
    title: "Excelsior without Naujoks until February",
    summary: "Excelsior midfielder Noah Naujoks is expected to be out until late February with an ankle injury. They are 11th with 20 points after 16 games and restart with two Rotterdam derbies, at Sparta on Saturday, January 9, and at home to Feyenoord on Saturday, January 16.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "fc-groningen",
    title: "Groningen say Van Bergen is not for sale",
    summary: "Groningen have told supporters that Thom van Bergen, the Eredivisie's top scorer at the winter break, is not for sale. Former director Hans Nijland says the club should take any bid of €10 million or more seriously. Groningen are 9th with 23 points and host Go Ahead Eagles on Sunday, January 10.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "fc-twente",
    title: "AC Milan linked with Twente's Nijstad",
    summary: "AC Milan are reported in Italy to be interested in Twente defender Ruud Nijstad, who is expected back from a knee injury around March. Twente are 4th with 33 points after 16 games, one point behind Heerenveen with a game in hand, and host Fortuna Sittard on Friday, January 8.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "fc-utrecht",
    title: "Utrecht hope to have Ohio back",
    summary: "Utrecht forward Noah Ohio could be back from a knee injury when they visit PEC Zwolle on Saturday, January 9. They are 13th with 19 points after 17 games and ended the year with a 0-0 draw against Heerenveen. A KNVB Cup trip to AZ follows on Tuesday, January 12.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "go-ahead-eagles",
    title: "Kramer expects to stay at Go Ahead Eagles",
    summary: "Go Ahead Eagles captain Joris Kramer, linked with Swedish club Djurgården, says he expects to stay until the summer. His contract runs until 2029. The Eagles are 10th with 21 points after 17 games and visit Groningen on Sunday, January 10.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "nec-nijmegen",
    title: "NEC close to naming Christian Titz as coach",
    summary: "NEC are reported to be close to a deal with German coach Christian Titz, formerly of Hannover 96 and Hamburg. He would replace Dick Schreuder, who is set to join Sporting Kansas City. NEC are 8th with 23 points after 17 games and host Cambuur on Sunday, January 10.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "pec-zwolle",
    title: "PEC Zwolle looking for a midfielder",
    summary: "PEC Zwolle are reported to be looking for a new midfielder this winter. They return to training on January 2 and are 14th with 17 points after 17 games. They host Utrecht, two points above them, on Saturday, January 9.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "cambuur",
    title: "Hamache set for record move to Villarreal",
    summary: "Cambuur are reported to have agreed to sell winger Ilyes Hamache to Villarreal for about €7 million, which would be a club record. He has seven league goals this season. Cambuur are 12th with 19 points after 17 games and visit NEC on Sunday, January 10.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "heerenveen",
    title: "Heerenveen close to keeping coach Veldman",
    summary: "Heerenveen have said they are close to a new contract with coach Robin Veldman, who is reported to have turned down Feyenoord. They are 3rd with 34 points after 17 games. They visit AZ on Saturday, January 9, then host NEC in the KNVB Cup on Wednesday, January 13.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "sparta-rotterdam",
    title: "Sparta close to signing Abdihakim Ali",
    summary: "Sparta Rotterdam are reported to be close to signing midfielder Abdihakim Ali, 24, on a free transfer from Swedish club AIK, where his contract ends on December 31. Sparta are 15th with 16 points after 16 games and host Excelsior on Saturday, January 9.",
    writtenAt: "2026-12-28",
  },
  {
    clubId: "willem-ii",
    title: "Willem II could lose loan striker Chido Obi",
    summary: "Manchester United are reported to want striker Chido Obi back early from his loan at Willem II, where he has not scored in seven appearances. Willem II are bottom with 8 points after 17 games, six points behind Telstar, and host Ajax on Saturday, January 9.",
    writtenAt: "2026-12-28",
  },
];
