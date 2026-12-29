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
    title: "Moreirense look to end winless run against Viseu",
    summary: "Moreirense host Académico de Viseu on Sunday, January 3, having not lost any of their last four meetings with them. They are 12th with 16 points after 15 games and without a win in five league games. Fans can watch an open training session on January 1.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "casa-pia",
    title: "Casa Pia keep Sequeira in goal for Famalicão",
    summary: "Casa Pia host Famalicão on Tuesday, December 29, still looking for a first home league win this season. Coach Filipe Coelho says Patrick Sequeira stays in goal, as André Gomes is not yet fully fit. They are 16th with 11 points after 15 games.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "arouca",
    title: "Trezza scores as Arouca draw at Gil Vicente",
    summary: "Arouca drew 1-1 at Gil Vicente on December 28, with Alfonso Trezza putting them ahead after 13 minutes. Coach Vitor Severino was sent off late on. Arouca have gone six games without a win and are 7th with 24 points after 16 games. They host Benfica on Sunday, January 10.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "academico-viseu",
    title: "Viseu lose Gambor for the rest of the season",
    summary: "Académico de Viseu defender Hugo Gambor needs knee surgery and is set to miss the rest of the season. Coach Bruno Pinheiro is banned for the trip to Moreirense on Sunday, January 3. Viseu are 8th with 21 points after 15 games but have not won in five league games.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "alverca",
    title: "Alverca short of options at Estoril",
    summary: "Alverca visit bottom side Estoril on Wednesday, December 30, without the suspended Davy Gui. Bastien Meupiyou, Sabit Abdulai, Nabil Touaizi and Zé Rafael are injured, and Steven Baseya has an ankle knock. Alverca have 18 points after 15 games and lost their last two in the league.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "braga",
    title: "Gabriel Silva double gives Braga win at Marítimo",
    summary: "Braga won 2-0 at Marítimo on December 28, with Gabriel Silva scoring twice in five minutes early in the second half. They are up to 5th with 27 points after 16 games, two behind Santa Clara in 4th. A Taça de Portugal trip to Gil Vicente follows on Sunday, January 3.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "estoril-praia",
    title: "Estoril count on home form against Alverca",
    summary: "Estoril host Alverca on Wednesday, December 30, and all six of their points this season have come at home. Ferro is suspended, while Fabrício Garcia and Israel Salazar are out with knee injuries. Estoril are bottom after 14 games, with Xavi Sintes expected to come into defence.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "estrela-amadora",
    title: "Amadora end the year with cup tie at Felgueiras",
    summary: "Estrela da Amadora visit Felgueiras in the Taça de Portugal last 16 on Thursday, December 31, with the winner going to Sporting in the quarter-finals. Amadora lost 4-0 at Santa Clara on December 27 and have 15 points after 16 league games.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "famalicao",
    title: "Famalicão want a tighter defence at Casa Pia",
    summary: "Famalicão visit Casa Pia on Tuesday, December 29, with coach Ricardo Silva asking for better defending after the 4-3 defeat to Porto. Óscar Aranda scored a hat-trick in that game. Leny Meyer is likely out with a muscle problem. Famalicão are 10th with 17 points after 15 games.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "gil-vicente",
    title: "Lausen earns Gil Vicente a point against Arouca",
    summary: "Gil Vicente drew 1-1 at home to Arouca on December 28, with Andreas Lausen equalising in the 29th minute. They are 6th with 25 points after 16 games, two behind Braga in 5th. They host Braga in the Taça de Portugal on Sunday, January 3.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "maritimo",
    title: "Marítimo pay for missed chances against Braga",
    summary: "Marítimo lost 2-0 at home to Braga on December 28, conceding twice in five minutes after the break. Coach João Pereira felt his team were better in the first half but did not take their chances. They are 17th with 9 points from 15 games and visit Alverca on Sunday, January 10.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "nacional",
    title: "Nacional beaten 3-1 at leaders Porto",
    summary: "Nacional lost 3-1 at Porto on December 28, after Abdel Njoya had made it 1-1 in the 20th minute. Coach João Henriques said his team's own mistakes decided the game, and he expects some squad changes in January. Nacional have 17 points after 16 games and host Gil Vicente on Sunday, January 10.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "rio-ave",
    title: "Tamble in form as Rio Ave prepare for Vitória",
    summary: "Rio Ave striker Tamble has scored in each of the last three games ahead of the trip to Vitória SC on Sunday, January 3. Coach Vasco Seabra has already won there this season, with Arouca. Rio Ave are 15th with 12 points after 15 games.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "santa-clara",
    title: "Santa Clara start 2027 at Sporting",
    summary: "Santa Clara visit Sporting on Saturday, January 2, after ending the year with a 4-0 win over Estrela da Amadora. They are 4th with 29 points after 16 games, but Braga's win at Marítimo cut the gap to 5th place to two points.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "vitoria-sc",
    title: "Vitória SC short of left-backs for Rio Ave",
    summary: "Vitória SC left-back Tomás Rodrigues has broken his nose and is a doubt for the home game against Rio Ave on Sunday, January 3. João Mendes is already out and has knee surgery in early January. Captain Samu is suspended. Vitória are 14th with 15 points after 15 games.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "ado-den-haag",
    title: "ADO linked with Heerenveen left-back Bladi",
    summary: "ADO Den Haag are reported to be interested in Heerenveen left-back Darling Bladi, who could leave on loan. The Dutch transfer window opens on January 4. ADO are 17th with 10 points after 16 games, four behind Telstar, who they host on Sunday, January 10.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "az-alkmaar",
    title: "AZ could have four players back in January",
    summary: "Kees Smit, Stije Resink, Lewis Schouten and Jizz Hornkamp could all return from injury for AZ after the winter break, while Ayoub Oufkir has a broken toe. AZ are 5th with 30 points after 17 games and host Heerenveen, four points above them, on Saturday, January 9.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "excelsior",
    title: "Excelsior linked with striker Jordi Paulina",
    summary: "Excelsior are reported to have held talks about signing Curaçao striker Jordi Paulina, 22, from Fortuna Düsseldorf in January. They are 11th with 20 points after 16 games and restart with two Rotterdam derbies, at Sparta on Saturday, January 9, and at home to Feyenoord on Saturday, January 16.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "fc-groningen",
    title: "Van Bergen talk continues at Groningen",
    summary: "Thom van Bergen, the Eredivisie's top scorer at the winter break, is still the subject of transfer talk, although Groningen have told supporters he is not for sale. They ended the year with a win at Cambuur, are 9th with 23 points after 17 games and host Go Ahead Eagles on Sunday, January 10.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "fc-twente",
    title: "Twente linked with winger Oliver Antman",
    summary: "Twente and Feyenoord are reported to be interested in Anderlecht winger Oliver Antman, who led the Eredivisie in assists with Go Ahead Eagles in 2024/25. Twente are 4th with 33 points after 16 games, one behind Heerenveen with a game in hand. They host Fortuna Sittard on Friday, January 8.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "fc-utrecht",
    title: "FCSB reported to want Utrecht's Adrian Blake",
    summary: "Romanian club FCSB are reported to be interested in Utrecht forward Adrian Blake, whose contract ends this summer. Utrecht are 13th with 19 points after 17 games. They visit PEC Zwolle on Saturday, January 9, and go to AZ in the KNVB Cup on Tuesday, January 12.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "go-ahead-eagles",
    title: "Go Ahead Eagles without Meulensteen this season",
    summary: "Go Ahead Eagles midfielder Melle Meulensteen will miss the rest of the season with a serious knee injury from the 3-2 win over Twente. The Eagles ended the year with a 0-0 draw against Ajax. They are 10th with 21 points after 17 games and visit Groningen on Sunday, January 10.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "nec-nijmegen",
    title: "NEC wait on change of coach",
    summary: "NEC coach Dick Schreuder's move to Sporting Kansas City is reported to be almost done, with German coach Christian Titz close to replacing him. Winger Clement Bischoff was named in the Eredivisie team of the month for December. NEC are 8th with 23 points after 17 games and host Cambuur on Sunday, January 10.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "pec-zwolle",
    title: "PEC Zwolle need cover for injured Fichtinger",
    summary: "PEC Zwolle midfielder Nick Fichtinger is out for the rest of the season with a serious knee injury, and the club are reported to want a replacement in January. PEC return to training on January 2. They are 14th with 17 points after 17 games and host Utrecht on Saturday, January 9.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "cambuur",
    title: "Cambuur confirm record sale of Hamache",
    summary: "Cambuur have confirmed the sale of winger Ilyes Hamache to Villarreal for a club-record fee. He signed until 2032 and leaves after seven goals and four assists in 16 league games. Cambuur are 12th with 19 points after 17 games and visit NEC on Sunday, January 10.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "heerenveen",
    title: "Heerenveen could let Bladi leave on loan",
    summary: "Heerenveen are reported to be open to loaning out left-back Darling Bladi, who has played only once in the league, with ADO Den Haag interested. The club have also said they are close to a new contract with coach Robin Veldman. They are 3rd with 34 points and visit AZ on Saturday, January 9.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "sparta-rotterdam",
    title: "Sparta wait on midfielder Abdihakim Ali",
    summary: "Sparta Rotterdam are reported to be close to signing midfielder Abdihakim Ali, 24, whose contract at Swedish club AIK ends on December 31. Sparta are 15th with 16 points after 16 games, two points above Telstar, and restart with a Rotterdam derby at home to Excelsior on Saturday, January 9.",
    writtenAt: "2026-12-29",
  },
  {
    clubId: "willem-ii",
    title: "Willem II coach Streppel wants new players",
    summary: "Willem II coach Jurgen Streppel wants winter signings to help in the fight against relegation. Manchester United are reported to have decided to recall striker Chido Obi from his loan. Willem II are bottom with 8 points after 17 games, six behind Telstar, and host Ajax on Saturday, January 9.",
    writtenAt: "2026-12-29",
  },
];
