// 연습용 가짜 서버. 응답만 흉내 내고 실제로 저장하지는 않는다.
const BASE_URL = 'https://jsonplaceholder.typicode.com/posts'

// 읽기(Read): GET /posts — 글 목록을 받아온다
export async function getPosts() {
  const res = await fetch(`${BASE_URL}?_limit=5`)
  if (!res.ok) throw new Error('글 목록을 불러오지 못했습니다.')
  return res.json()
}

// 쓰기(Create): POST /posts — 새 글을 보낸다
export async function createPost(post) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }, // "JSON을 보냅니다"
    body: JSON.stringify(post), // 객체 → 글자
  })
  if (!res.ok) throw new Error('글을 저장하지 못했습니다.')
  return res.json()
}

// 고치기(Update): PUT /posts/:id — 그 글을 통째로 바꾼다
export async function updatePost(id, post) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post),
  })
  if (!res.ok) throw new Error('글을 수정하지 못했습니다.')
  return res.json()
}

// 지우기(Delete): DELETE /posts/:id — 보낼 내용이 없어 두 줄이 필요 없다
export async function deletePost(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('글을 삭제하지 못했습니다.')
  return true
}
