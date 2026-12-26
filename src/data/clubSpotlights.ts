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
    title: "Moreirense end the year five without a win",
    summary: "Moreirense drew 1-1 at Nacional on December 20 and are five league games without a win. Striker Vonić has scored in each of the last three. They are 12th with 16 points after 15 games and host Académico de Viseu on Sunday, January 3.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "casa-pia",
    title: "Casa Pia look to end winless run on Tuesday",
    summary: "Casa Pia host Famalicão on Tuesday, December 29, still looking for a first league win since October 24. They drew 1-1 at Arouca on December 19 and are 16th with 11 points after 15 games, one point behind Rio Ave.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "arouca",
    title: "Arouca can go above Gil Vicente on Monday",
    summary: "Arouca visit Gil Vicente on Monday, December 28, and a win would take them above their hosts. Pedro Santos and Puche are expected to miss out and captain Tiago Esgaio is a doubt. They are 7th with 23 points after 15 games.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "academico-viseu",
    title: "Académico ask for hearing over refereeing",
    summary: "Académico de Viseu have asked for a hearing with the refereeing council after losing 3-2 at Braga on December 22 to a stoppage-time penalty. They are 8th with 21 points after 15 games and visit Moreirense on Sunday, January 3.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "alverca",
    title: "Alverca without Davy Gui at Estoril",
    summary: "Alverca visit bottom side Estoril on Wednesday, December 30, without the suspended Davy Gui, who picked up a fifth yellow card against Gil Vicente. They have lost their last two league games and are 9th with 18 points after 15 games.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "braga",
    title: "Braga short of defenders for Marítimo trip",
    summary: "Braga visit Marítimo on Monday, December 28, with defenders Lagerbielke, Niakaté and Barisic all injured. They are 6th with 24 points after 15 games, level with Gil Vicente, who they visit in the Taça de Portugal on Sunday, January 3.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "estoril-praia",
    title: "Estoril without Ferro against Alverca",
    summary: "Estoril host Alverca on Wednesday, December 30, with Ferro suspended after a fifth yellow card in the 3-1 defeat at Sporting. They are bottom with 6 points after 14 games, one game fewer than most of the table. The postponed home game against Marítimo follows on Monday, January 4.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "estrela-amadora",
    title: "Amadora visit Santa Clara on Sunday",
    summary: "Estrela da Amadora visit 4th-placed Santa Clara on Sunday, December 27, without the suspended Doué and the injured Marcus, Scholze and Arévalo. They are winless in five away league games but have scored in seven games in a row, and have 15 points after 15 games.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "famalicao",
    title: "Famalicão visit Casa Pia on Tuesday",
    summary: "Famalicão visit 16th-placed Casa Pia on Tuesday, December 29, with no players suspended. They lost 4-3 at home to leaders Porto on December 21 and are 10th with 17 points after 15 games, level with Nacional.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "gil-vicente",
    title: "Esgaio back as Gil Vicente host Arouca",
    summary: "Gil Vicente host Arouca on Monday, December 28, with Ricardo Esgaio back from a one-match ban. Elimbi and Tchaptchet are out injured. They are 5th with 24 points after 15 games, one point ahead of Arouca, and host Braga in the Taça de Portugal on Sunday, January 3.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "maritimo",
    title: "Marítimo chase first league win since August",
    summary: "Marítimo host Braga on Monday, December 28, without a league win since August 16, a run of 12 games. They drew 1-1 at Estrela da Amadora on December 20 and are 17th with 9 points after 14 games, one game fewer than most of the table.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "nacional",
    title: "Nacional take good form to leaders Porto",
    summary: "Nacional visit unbeaten leaders Porto on Monday, December 28, with one defeat in their last four league games. Léo Santos and Miguel Baeza are being treated for injuries. They are 11th with 17 points after 15 games, level with Famalicão.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "rio-ave",
    title: "Rio Ave look to fix leaky defence",
    summary: "Rio Ave have conceded 32 goals in 15 games, the most in the league and a club record at this stage. They are 15th with 12 points, one point above Casa Pia, and visit Vitória SC on Sunday, January 3.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "santa-clara",
    title: "Santa Clara host Amadora on Sunday",
    summary: "Santa Clara host Estrela da Amadora on Sunday, December 27, looking to end a run of three league games without a win. Lucas Soares, Tomás Araújo and Gonçalo Paciência are out injured. They are 4th with 26 points after 15 games, two points ahead of Gil Vicente and Braga.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "vitoria-sc",
    title: "Vitória SC without captain Samu",
    summary: "Vitória SC host Rio Ave on Sunday, January 3, without captain Samu, suspended after a fifth yellow card in the 1-1 draw at Santa Clara. Mukendi could return from a muscle injury. They have 15 points after 15 games, level with Estrela da Amadora.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "ado-den-haag",
    title: "Steijn wants new players at ADO",
    summary: "ADO Den Haag coach Maurice Steijn wants reinforcements in every line this winter. His side are 17th with 10 points after 16 games, four points behind Telstar, who they host after the winter break on Sunday, January 10. Training restarts on January 2.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "az-alkmaar",
    title: "AZ host Heerenveen after the break",
    summary: "AZ are on their winter break in 5th with 30 points after 17 games, four points behind Heerenveen. They ended the year with a 3-1 win at Excelsior and restart at home to Heerenveen on Saturday, January 9, then host Utrecht in the KNVB Cup on Tuesday, January 12.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "excelsior",
    title: "Two Rotterdam derbies await Excelsior",
    summary: "Excelsior restart after the winter break with two Rotterdam derbies, at Sparta on Saturday, January 9, and at home to Feyenoord on Saturday, January 16. They are 11th with 20 points after 16 games, with a postponed game at ADO Den Haag set for Friday, February 5.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "fc-groningen",
    title: "Groningen restart at home on January 10",
    summary: "Groningen are on their winter break in 9th with 23 points after 17 games, level with NEC. They won their last two games of the year, 6-5 against Feyenoord and 2-1 at Cambuur, and host Go Ahead Eagles on Sunday, January 10.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "fc-twente",
    title: "Twente's Nijstad out until around March",
    summary: "Twente defender Ruud Nijstad is expected back around March from the knee injury he suffered in early December. Twente are 4th with 33 points after 16 games, one point behind Heerenveen with a game in hand, and restart at home to Fortuna Sittard on Friday, January 8.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "fc-utrecht",
    title: "Mark Otten stays as Utrecht coach",
    summary: "Utrecht have confirmed that Mark Otten, in charge since November, stays as head coach until at least the end of the season. They are 13th with 19 points after 17 games. After the winter break they visit PEC Zwolle on Saturday, January 9, then AZ in the KNVB Cup on Tuesday, January 12.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "go-ahead-eagles",
    title: "Go Ahead Eagles restart at Groningen",
    summary: "Go Ahead Eagles are on their winter break in 10th with 21 points after 17 games, after ending the year with a 0-0 draw against 2nd-placed Ajax. They visit Groningen on Sunday, January 10, then host NAC Breda in the KNVB Cup on Thursday, January 14.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "nec-nijmegen",
    title: "NEC set to lose coach Dick Schreuder",
    summary: "NEC coach Dick Schreuder is close to joining Sporting Kansas City, with the two clubs reported to have agreed in principle on December 23. NEC are 8th with 23 points after 17 games, after three league wins in a row, and host Cambuur after the winter break on Sunday, January 10.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "pec-zwolle",
    title: "PEC Zwolle back in training on January 2",
    summary: "PEC Zwolle return to training on January 2 and play a behind-closed-doors friendly on January 4. They are 14th with 17 points after 17 games and host Utrecht, two points above them, in their first league game after the winter break on Saturday, January 9.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "cambuur",
    title: "Villarreal reported to want Cambuur's Hamache",
    summary: "Villarreal are reported to have made a bid for Cambuur winger Ilyes Hamache, who has seven league goals this season. Cambuur are 12th with 19 points after 17 games. After the winter break they visit NEC on Sunday, January 10, then host Purmersteijn in the KNVB Cup on Wednesday, January 13.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "heerenveen",
    title: "Veldman close to new Heerenveen deal",
    summary: "Heerenveen say they are close to a new contract with coach Robin Veldman, who is reported to have turned down Feyenoord. They are 3rd with 34 points after 17 games. After the winter break they visit AZ on Saturday, January 9, then host NEC in the KNVB Cup on Wednesday, January 13.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "sparta-rotterdam",
    title: "Sparta own all of Het Kasteel again",
    summary: "Sparta Rotterdam announced on December 24 that they have bought back the last parts of their stadium, Het Kasteel, and own all of it for the first time since 1999. They are 15th with 16 points after 16 games and host Excelsior after the winter break on Saturday, January 9.",
    writtenAt: "2026-12-26",
  },
  {
    clubId: "willem-ii",
    title: "Willem II hope for winter signings",
    summary: "Willem II coach Jurgen Streppel hopes for new players this winter, with his side bottom on 8 points after 17 games. After the winter break they host Ajax on Saturday, January 9, then visit Almere City in the KNVB Cup on Tuesday, January 12.",
    writtenAt: "2026-12-26",
  },
];
