/**
 * Verified NBA 2K27 Quick Play Team Catalogue
 * Categories:
 *  - current: 30 Current NBA Teams
 *  - classic: 66 Classic NBA Teams in NBA 2K27
 *  - alltime: 30 All-Time NBA Franchise Teams
 *  - allstar: 2 All-Star Teams (East & West)
 *  - usa:     1 USA FIBA National Team (optional / mode-dependent)
 *
 * Excluded: WNBA teams, G League teams, and non-Quick Play rosters.
 */

const TEAM_COLORS = {
  ATL: ['#E03A3E', '#26282A'],
  BOS: ['#007A33', '#BA9653'],
  BKN: ['#2B2D33', '#000000'],
  CHA: ['#1D1160', '#00788C'],
  CHI: ['#CE1141', '#111111'],
  CLE: ['#860038', '#FDBB30'],
  DAL: ['#00538C', '#002B5E'],
  DEN: ['#0E2240', '#FEC524'],
  DET: ['#C8102E', '#1D42BA'],
  GSW: ['#1D428A', '#FFC72C'],
  HOU: ['#CE1141', '#1B1D22'],
  IND: ['#002D62', '#FDBB30'],
  LAC: ['#C8102E', '#1D428A'],
  LAL: ['#552583', '#FDB927'],
  MEM: ['#5D76A9', '#12173F'],
  MIA: ['#98002E', '#F9A01B'],
  MIL: ['#00471B', '#EEE1C6'],
  MIN: ['#0C2340', '#236192'],
  NJN: ['#002A60', '#CD1041'],
  NOP: ['#0C2340', '#C8102E'],
  NYK: ['#006BB6', '#F58426'],
  OKC: ['#007AC1', '#EF3B24'],
  ORL: ['#0077C0', '#161A22'],
  PHI: ['#006BB6', '#ED174C'],
  PHX: ['#1D1160', '#E56020'],
  POR: ['#E03A3E', '#111111'],
  SAC: ['#5A2D81', '#63727A'],
  SAS: ['#3A3E47', '#000000'],
  SEA: ['#00653A', '#FFC200'],
  TOR: ['#CE1141', '#1B1D22'],
  UTA: ['#002B5C', '#F9A01B'],
  WAS: ['#002B5C', '#E31837'],
  EAST: ['#006BB6', '#0E2240'],
  WEST: ['#C8102E', '#7A091B'],
  USA: ['#002868', '#BF0A30']
};

const CURRENT_TEAMS = [
  { id: 'cur-atl', name: 'Atlanta Hawks', abbr: 'ATL', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-bos', name: 'Boston Celtics', abbr: 'BOS', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-bkn', name: 'Brooklyn Nets', abbr: 'BKN', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-cha', name: 'Charlotte Hornets', abbr: 'CHA', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-chi', name: 'Chicago Bulls', abbr: 'CHI', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-cle', name: 'Cleveland Cavaliers', abbr: 'CLE', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-dal', name: 'Dallas Mavericks', abbr: 'DAL', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-den', name: 'Denver Nuggets', abbr: 'DEN', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-det', name: 'Detroit Pistons', abbr: 'DET', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-gsw', name: 'Golden State Warriors', abbr: 'GSW', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-hou', name: 'Houston Rockets', abbr: 'HOU', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-ind', name: 'Indiana Pacers', abbr: 'IND', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-lac', name: 'Los Angeles Clippers', abbr: 'LAC', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-lal', name: 'Los Angeles Lakers', abbr: 'LAL', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-mem', name: 'Memphis Grizzlies', abbr: 'MEM', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-mia', name: 'Miami Heat', abbr: 'MIA', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-mil', name: 'Milwaukee Bucks', abbr: 'MIL', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-min', name: 'Minnesota Timberwolves', abbr: 'MIN', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-nop', name: 'New Orleans Pelicans', abbr: 'NOP', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-nyk', name: 'New York Knicks', abbr: 'NYK', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-okc', name: 'Oklahoma City Thunder', abbr: 'OKC', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-orl', name: 'Orlando Magic', abbr: 'ORL', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-phi', name: 'Philadelphia 76ers', abbr: 'PHI', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-phx', name: 'Phoenix Suns', abbr: 'PHX', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-por', name: 'Portland Trail Blazers', abbr: 'POR', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-sac', name: 'Sacramento Kings', abbr: 'SAC', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-sas', name: 'San Antonio Spurs', abbr: 'SAS', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-tor', name: 'Toronto Raptors', abbr: 'TOR', category: 'current', era: '2K27', subtitle: 'Eastern Conference' },
  { id: 'cur-uta', name: 'Utah Jazz', abbr: 'UTA', category: 'current', era: '2K27', subtitle: 'Western Conference' },
  { id: 'cur-was', name: 'Washington Wizards', abbr: 'WAS', category: 'current', era: '2K27', subtitle: 'Eastern Conference' }
];

const CLASSIC_TEAMS = [
  { id: 'cls-77phi', name: '1976-77 Philadelphia 76ers', abbr: 'PHI', category: 'classic', era: "'77", subtitle: 'Julius Erving' },
  { id: 'cls-01phi', name: '2000-01 Philadelphia 76ers', abbr: 'PHI', category: 'classic', era: "'01", subtitle: 'Allen Iverson' },
  { id: 'cls-71mil', name: '1970-71 Milwaukee Bucks', abbr: 'MIL', category: 'classic', era: "'71", subtitle: 'Kareem Abdul-Jabbar' },
  { id: 'cls-85mil', name: '1984-85 Milwaukee Bucks', abbr: 'MIL', category: 'classic', era: "'85", subtitle: 'Sidney Moncrief' },
  { id: 'cls-86chi', name: '1985-86 Chicago Bulls', abbr: 'CHI', category: 'classic', era: "'86", subtitle: 'Michael Jordan' },
  { id: 'cls-89chi', name: '1988-89 Chicago Bulls', abbr: 'CHI', category: 'classic', era: "'89", subtitle: 'Michael Jordan' },
  { id: 'cls-91chi', name: '1990-91 Chicago Bulls', abbr: 'CHI', category: 'classic', era: "'91", subtitle: 'Michael Jordan' },
  { id: 'cls-93chi', name: '1992-93 Chicago Bulls', abbr: 'CHI', category: 'classic', era: "'93", subtitle: 'Michael Jordan' },
  { id: 'cls-96chi', name: '1995-96 Chicago Bulls', abbr: 'CHI', category: 'classic', era: "'96", subtitle: 'Michael Jordan' },
  { id: 'cls-98chi', name: '1997-98 Chicago Bulls', abbr: 'CHI', category: 'classic', era: "'98", subtitle: 'Michael Jordan' },
  { id: 'cls-11chi', name: '2010-11 Chicago Bulls', abbr: 'CHI', category: 'classic', era: "'11", subtitle: 'Derrick Rose' },
  { id: 'cls-90cle', name: '1989-90 Cleveland Cavaliers', abbr: 'CLE', category: 'classic', era: "'90", subtitle: 'Mark Price' },
  { id: 'cls-07cle', name: '2006-07 Cleveland Cavaliers', abbr: 'CLE', category: 'classic', era: "'07", subtitle: 'LeBron James' },
  { id: 'cls-16cle', name: '2015-16 Cleveland Cavaliers', abbr: 'CLE', category: 'classic', era: "'16", subtitle: 'LeBron James' },
  { id: 'cls-86bos', name: '1985-86 Boston Celtics', abbr: 'BOS', category: 'classic', era: "'86", subtitle: 'Larry Bird' },
  { id: 'cls-08bos', name: '2007-08 Boston Celtics', abbr: 'BOS', category: 'classic', era: "'08", subtitle: 'Kevin Garnett' },
  { id: 'cls-14lac', name: '2013-14 Los Angeles Clippers', abbr: 'LAC', category: 'classic', era: "'14", subtitle: 'Chris Paul' },
  { id: 'cls-06mem', name: '2005-06 Memphis Grizzlies', abbr: 'MEM', category: 'classic', era: "'06", subtitle: 'Pau Gasol' },
  { id: 'cls-13mem', name: '2012-13 Memphis Grizzlies', abbr: 'MEM', category: 'classic', era: "'13", subtitle: 'Marc Gasol' },
  { id: 'cls-86atl', name: '1985-86 Atlanta Hawks', abbr: 'ATL', category: 'classic', era: "'86", subtitle: 'Dominique Wilkins' },
  { id: 'cls-97mia', name: '1996-97 Miami Heat', abbr: 'MIA', category: 'classic', era: "'97", subtitle: 'Alonzo Mourning' },
  { id: 'cls-06mia', name: '2005-06 Miami Heat', abbr: 'MIA', category: 'classic', era: "'06", subtitle: 'Dwyane Wade' },
  { id: 'cls-13mia', name: '2012-13 Miami Heat', abbr: 'MIA', category: 'classic', era: "'13", subtitle: 'LeBron James' },
  { id: 'cls-93cha', name: '1992-93 Charlotte Hornets', abbr: 'CHA', category: 'classic', era: "'93", subtitle: 'Alonzo Mourning' },
  { id: 'cls-98uta', name: '1997-98 Utah Jazz', abbr: 'UTA', category: 'classic', era: "'98", subtitle: 'Karl Malone' },
  { id: 'cls-02sac', name: '2001-02 Sacramento Kings', abbr: 'SAC', category: 'classic', era: "'02", subtitle: 'Chris Webber' },
  { id: 'cls-72nyk', name: '1971-72 New York Knicks', abbr: 'NYK', category: 'classic', era: "'72", subtitle: 'Walt Frazier' },
  { id: 'cls-95nyk', name: '1994-95 New York Knicks', abbr: 'NYK', category: 'classic', era: "'95", subtitle: 'Patrick Ewing' },
  { id: 'cls-99nyk', name: '1998-99 New York Knicks', abbr: 'NYK', category: 'classic', era: "'99", subtitle: 'Patrick Ewing' },
  { id: 'cls-12nyk', name: '2011-12 New York Knicks', abbr: 'NYK', category: 'classic', era: "'12", subtitle: 'Carmelo Anthony' },
  { id: 'cls-65lal', name: '1964-65 Los Angeles Lakers', abbr: 'LAL', category: 'classic', era: "'65", subtitle: 'Jerry West' },
  { id: 'cls-71lal', name: '1970-71 Los Angeles Lakers', abbr: 'LAL', category: 'classic', era: "'71", subtitle: 'Jerry West' },
  { id: 'cls-87lal', name: '1986-87 Los Angeles Lakers', abbr: 'LAL', category: 'classic', era: "'87", subtitle: 'Magic Johnson' },
  { id: 'cls-91lal', name: '1990-91 Los Angeles Lakers', abbr: 'LAL', category: 'classic', era: "'91", subtitle: 'Magic Johnson' },
  { id: 'cls-98lal', name: '1997-98 Los Angeles Lakers', abbr: 'LAL', category: 'classic', era: "'98", subtitle: "Shaquille O'Neal" },
  { id: 'cls-01lal', name: '2000-01 Los Angeles Lakers', abbr: 'LAL', category: 'classic', era: "'01", subtitle: 'Kobe Bryant' },
  { id: 'cls-04lal', name: '2003-04 Los Angeles Lakers', abbr: 'LAL', category: 'classic', era: "'04", subtitle: 'Kobe Bryant' },
  { id: 'cls-95orl', name: '1994-95 Orlando Magic', abbr: 'ORL', category: 'classic', era: "'95", subtitle: "Shaquille O'Neal" },
  { id: 'cls-03dal', name: '2002-03 Dallas Mavericks', abbr: 'DAL', category: 'classic', era: "'03", subtitle: 'Dirk Nowitzki' },
  { id: 'cls-11dal', name: '2010-11 Dallas Mavericks', abbr: 'DAL', category: 'classic', era: "'11", subtitle: 'Dirk Nowitzki' },
  { id: 'cls-02njn', name: '2001-02 New Jersey Nets', abbr: 'NJN', category: 'classic', era: "'02", subtitle: 'Jason Kidd' },
  { id: 'cls-94den', name: '1993-94 Denver Nuggets', abbr: 'DEN', category: 'classic', era: "'94", subtitle: 'Mahmoud Abdul-Rauf' },
  { id: 'cls-08den', name: '2007-08 Denver Nuggets', abbr: 'DEN', category: 'classic', era: "'08", subtitle: 'Carmelo Anthony' },
  { id: 'cls-14ind', name: '2013-14 Indiana Pacers', abbr: 'IND', category: 'classic', era: "'14", subtitle: 'Paul George' },
  { id: 'cls-89det', name: '1988-89 Detroit Pistons', abbr: 'DET', category: 'classic', era: "'89", subtitle: 'Isiah Thomas' },
  { id: 'cls-04det', name: '2003-04 Detroit Pistons', abbr: 'DET', category: 'classic', era: "'04", subtitle: 'Chauncey Billups' },
  { id: 'cls-00tor', name: '1999-00 Toronto Raptors', abbr: 'TOR', category: 'classic', era: "'00", subtitle: 'Vince Carter' },
  { id: 'cls-19tor', name: '2018-19 Toronto Raptors', abbr: 'TOR', category: 'classic', era: "'19", subtitle: 'Kawhi Leonard' },
  { id: 'cls-94hou', name: '1993-94 Houston Rockets', abbr: 'HOU', category: 'classic', era: "'94", subtitle: 'Hakeem Olajuwon' },
  { id: 'cls-08hou', name: '2007-08 Houston Rockets', abbr: 'HOU', category: 'classic', era: "'08", subtitle: 'Tracy McGrady' },
  { id: 'cls-98sas', name: '1997-98 San Antonio Spurs', abbr: 'SAS', category: 'classic', era: "'98", subtitle: 'David Robinson' },
  { id: 'cls-05sas', name: '2004-05 San Antonio Spurs', abbr: 'SAS', category: 'classic', era: "'05", subtitle: 'Tim Duncan' },
  { id: 'cls-14sas', name: '2013-14 San Antonio Spurs', abbr: 'SAS', category: 'classic', era: "'14", subtitle: 'Kawhi Leonard' },
  { id: 'cls-03phx', name: '2002-03 Phoenix Suns', abbr: 'PHX', category: 'classic', era: "'03", subtitle: 'Shawn Marion' },
  { id: 'cls-05phx', name: '2004-05 Phoenix Suns', abbr: 'PHX', category: 'classic', era: "'05", subtitle: 'Steve Nash' },
  { id: 'cls-96sea', name: '1995-96 Seattle SuperSonics', abbr: 'SEA', category: 'classic', era: "'96", subtitle: 'Gary Payton' },
  { id: 'cls-12okc', name: '2011-12 Oklahoma City Thunder', abbr: 'OKC', category: 'classic', era: "'12", subtitle: 'Kevin Durant' },
  { id: 'cls-04min', name: '2003-04 Minnesota Timberwolves', abbr: 'MIN', category: 'classic', era: "'04", subtitle: 'Kevin Garnett' },
  { id: 'cls-91por', name: '1990-91 Portland Trail Blazers', abbr: 'POR', category: 'classic', era: "'91", subtitle: 'Clyde Drexler' },
  { id: 'cls-00por', name: '1999-00 Portland Trail Blazers', abbr: 'POR', category: 'classic', era: "'00", subtitle: 'Arvydas Sabonis' },
  { id: 'cls-10por', name: '2009-10 Portland Trail Blazers', abbr: 'POR', category: 'classic', era: "'10", subtitle: 'Brandon Roy' },
  { id: 'cls-91gsw', name: '1990-91 Golden State Warriors', abbr: 'GSW', category: 'classic', era: "'91", subtitle: 'Chris Mullin' },
  { id: 'cls-07gsw', name: '2006-07 Golden State Warriors', abbr: 'GSW', category: 'classic', era: "'07", subtitle: 'Baron Davis' },
  { id: 'cls-16gsw', name: '2015-16 Golden State Warriors', abbr: 'GSW', category: 'classic', era: "'16", subtitle: 'Stephen Curry' },
  { id: 'cls-17gsw', name: '2016-17 Golden State Warriors', abbr: 'GSW', category: 'classic', era: "'17", subtitle: 'Kevin Durant' },
  { id: 'cls-07was', name: '2006-07 Washington Wizards', abbr: 'WAS', category: 'classic', era: "'07", subtitle: 'Gilbert Arenas' }
];

const ALL_TIME_TEAMS = [
  { id: 'at-atl', name: 'All-Time Atlanta Hawks', abbr: 'ATL', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-bos', name: 'All-Time Boston Celtics', abbr: 'BOS', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-bkn', name: 'All-Time Brooklyn Nets', abbr: 'BKN', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-cha', name: 'All-Time Charlotte Hornets', abbr: 'CHA', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-chi', name: 'All-Time Chicago Bulls', abbr: 'CHI', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-cle', name: 'All-Time Cleveland Cavaliers', abbr: 'CLE', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-dal', name: 'All-Time Dallas Mavericks', abbr: 'DAL', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-den', name: 'All-Time Denver Nuggets', abbr: 'DEN', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-det', name: 'All-Time Detroit Pistons', abbr: 'DET', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-gsw', name: 'All-Time Golden State Warriors', abbr: 'GSW', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-hou', name: 'All-Time Houston Rockets', abbr: 'HOU', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-ind', name: 'All-Time Indiana Pacers', abbr: 'IND', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-lac', name: 'All-Time Los Angeles Clippers', abbr: 'LAC', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-lal', name: 'All-Time Los Angeles Lakers', abbr: 'LAL', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-mem', name: 'All-Time Memphis Grizzlies', abbr: 'MEM', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-mia', name: 'All-Time Miami Heat', abbr: 'MIA', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-mil', name: 'All-Time Milwaukee Bucks', abbr: 'MIL', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-min', name: 'All-Time Minnesota Timberwolves', abbr: 'MIN', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-nop', name: 'All-Time New Orleans Pelicans', abbr: 'NOP', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-nyk', name: 'All-Time New York Knicks', abbr: 'NYK', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-okc', name: 'All-Time Oklahoma City Thunder', abbr: 'OKC', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-orl', name: 'All-Time Orlando Magic', abbr: 'ORL', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-phi', name: 'All-Time Philadelphia 76ers', abbr: 'PHI', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-phx', name: 'All-Time Phoenix Suns', abbr: 'PHX', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-por', name: 'All-Time Portland Trail Blazers', abbr: 'POR', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-sac', name: 'All-Time Sacramento Kings', abbr: 'SAC', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-sas', name: 'All-Time San Antonio Spurs', abbr: 'SAS', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-tor', name: 'All-Time Toronto Raptors', abbr: 'TOR', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-uta', name: 'All-Time Utah Jazz', abbr: 'UTA', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' },
  { id: 'at-was', name: 'All-Time Washington Wizards', abbr: 'WAS', category: 'alltime', era: 'ALL-TIME', subtitle: 'Franchise Legends' }
];

const ALL_STAR_TEAMS = [
  { id: 'as-east', name: 'Eastern Conference All-Stars', abbr: 'EAST', category: 'allstar', era: 'ALL-STAR', subtitle: 'NBA All-Star Squad' },
  { id: 'as-west', name: 'Western Conference All-Stars', abbr: 'WEST', category: 'allstar', era: 'ALL-STAR', subtitle: 'NBA All-Star Squad' }
];

const USA_TEAMS = [
  { id: 'usa-fiba', name: 'USA National Team', abbr: 'USA', category: 'usa', era: 'FIBA', subtitle: 'USA Basketball' }
];

window.NBA2K27_DATA = {
  colors: TEAM_COLORS,
  categories: [
    {
      id: 'current',
      label: 'Current NBA Teams',
      note: 'All 30 active NBA 2K27 rosters',
      defaultEnabled: true,
      optionalBadge: null,
      teams: CURRENT_TEAMS
    },
    {
      id: 'classic',
      label: 'Classic Teams',
      note: '66 verified NBA 2K27 Classic squads',
      defaultEnabled: true,
      optionalBadge: null,
      teams: CLASSIC_TEAMS
    },
    {
      id: 'alltime',
      label: 'All-Time Teams',
      note: 'All 30 franchise All-Time rosters',
      defaultEnabled: true,
      optionalBadge: null,
      teams: ALL_TIME_TEAMS
    },
    {
      id: 'allstar',
      label: 'All-Star Teams',
      note: 'Eastern & Western Conference All-Stars',
      defaultEnabled: true,
      optionalBadge: null,
      teams: ALL_STAR_TEAMS
    },
    {
      id: 'usa',
      label: 'USA National Team',
      note: 'FIBA USA squad — toggle on if available in your mode',
      defaultEnabled: false,
      optionalBadge: 'FIBA / Optional',
      teams: USA_TEAMS
    }
  ]
};
