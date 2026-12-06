import json
import urllib.request
body = json.dumps({"message": "قهوة", "session_id": "t", "user_id": "t", "language": "ar"})
req = urllib.request.Request("http://localhost:3000/api/recommend", data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
with urllib.request.urlopen(req) as r:
    data = json.loads(r.read())
    print(json.dumps(data, indent=2))
