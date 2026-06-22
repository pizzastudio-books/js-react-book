// code/ch18/src/data/mockMovies.js
// OMDb API 키가 없을 때 검색과 상세에 쓰는 mock 데이터입니다.
// 필드 이름은 OMDb 응답 형식과 똑같이 맞췄습니다.
// 그래서 나중에 진짜 API로 바꿔도 화면 컴포넌트를 고칠 필요가 없습니다.

export const mockMovies = [
  {
    imdbID: 'tt0111161',
    Title: '쇼생크 탈출',
    Year: '1994',
    Type: 'movie',
    Genre: '드라마',
    Director: '프랭크 다라본트',
    imdbRating: '9.3',
    Poster: 'N/A',
    Plot: '누명을 쓰고 감옥에 갇힌 은행가가 희망을 잃지 않고 자유를 향해 나아가는 이야기.',
  },
  {
    imdbID: 'tt0468569',
    Title: '다크 나이트',
    Year: '2008',
    Type: 'movie',
    Genre: '액션',
    Director: '크리스토퍼 놀란',
    imdbRating: '9.0',
    Poster: 'N/A',
    Plot: '배트맨이 혼돈을 즐기는 빌런 조커와 맞서며 고담시의 영혼을 두고 싸운다.',
  },
  {
    imdbID: 'tt1375666',
    Title: '인셉션',
    Year: '2010',
    Type: 'movie',
    Genre: 'SF',
    Director: '크리스토퍼 놀란',
    imdbRating: '8.8',
    Poster: 'N/A',
    Plot: '꿈속에 들어가 생각을 훔치는 전문가가, 이번엔 생각을 "심는" 임무에 도전한다.',
  },
  {
    imdbID: 'tt0816692',
    Title: '인터스텔라',
    Year: '2014',
    Type: 'movie',
    Genre: 'SF',
    Director: '크리스토퍼 놀란',
    imdbRating: '8.7',
    Poster: 'N/A',
    Plot: '멸망해 가는 지구를 떠나, 인류의 새 보금자리를 찾아 우주로 떠나는 탐험가들의 이야기.',
  },
  {
    imdbID: 'tt0109830',
    Title: '포레스트 검프',
    Year: '1994',
    Type: 'movie',
    Genre: '드라마',
    Director: '로버트 저메키스',
    imdbRating: '8.8',
    Poster: 'N/A',
    Plot: '순수한 마음의 한 남자가 현대사의 굵직한 순간들을 우연히 통과하며 살아가는 이야기.',
  },
  {
    imdbID: 'tt6751668',
    Title: '기생충',
    Year: '2019',
    Type: 'movie',
    Genre: '드라마',
    Director: '봉준호',
    imdbRating: '8.5',
    Poster: 'N/A',
    Plot: '가난한 가족이 부잣집에 하나둘 스며들며 벌어지는, 웃음과 비극이 뒤섞인 이야기.',
  },
  {
    imdbID: 'tt4154796',
    Title: '어벤져스: 엔드게임',
    Year: '2019',
    Type: 'movie',
    Genre: '액션',
    Director: '루소 형제',
    imdbRating: '8.4',
    Poster: 'N/A',
    Plot: '절반이 사라진 우주를 되돌리기 위해 남은 히어로들이 마지막 작전에 나선다.',
  },
  {
    imdbID: 'tt2380307',
    Title: '코코',
    Year: '2017',
    Type: 'movie',
    Genre: '애니메이션',
    Director: '리 언크리치',
    imdbRating: '8.4',
    Poster: 'N/A',
    Plot: '음악을 사랑하는 소년이 "죽은 자들의 세상"에서 가족의 진짜 이야기를 찾아간다.',
  },
]

// 제목에 검색어가 들어 있는 영화만 골라 돌려줍니다.
export function searchMockMovies(query) {
  const keyword = query.trim().toLowerCase()
  if (!keyword) return []
  return mockMovies.filter((movie) =>
    movie.Title.toLowerCase().includes(keyword)
  )
}

// imdbID 로 영화 한 편을 찾습니다. 없으면 null 을 돌려줍니다.
export function findMockMovie(id) {
  return mockMovies.find((movie) => movie.imdbID === id) || null
}
