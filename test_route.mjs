import { POST } from './src/app/api/recommend/route.ts';
const req = new Request('http://localhost/api/recommend', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({message:'قهوة', session_id:'t', user_id:'t', language:'ar'})});
const res = await POST(req);
const data = await res.json();
console.log(JSON.stringify(data, null, 1));
