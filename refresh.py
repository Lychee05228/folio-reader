"""Build a data-only public index from the publishers' RSS feeds."""
import concurrent.futures, datetime as dt, email.utils, html, json, pathlib, re, urllib.request, urllib.parse, xml.etree.ElementTree as ET

feeds = [["OpenAI","https://openai.com/news/rss.xml"],["Google AI","https://blog.google/innovation-and-ai/technology/ai/rss/"],["Hugging Face","https://huggingface.co/blog/feed.xml"],["量子位","https://www.qbitai.com/feed"],["雷峰网","https://www.leiphone.com/feed"],["IT之家","https://www.ithome.com/rss/"],["DeepMind","https://deepmind.google/blog/rss.xml"],["NVIDIA","https://blogs.nvidia.com/feed/"],["微软研究院","https://www.microsoft.com/en-us/research/feed/"]]
tz = dt.timezone(dt.timedelta(hours=8))
now = dt.datetime.now(tz)
path = pathlib.Path('latest.json')
previous = json.loads(path.read_text(encoding='utf8'))['rows'] if path.exists() else []

def collect(pair):
    name, url = pair
    try:
        req = urllib.request.Request(url, headers={'User-Agent':'Folio RSS Reader/1.0'})
        with urllib.request.urlopen(req, timeout=18) as response:
            raw = response.read(5000000)
        if b'<!ENTITY' in raw:
            raise ValueError()
        rows = {}
        for item in ET.fromstring(raw).iter('item'):
            try:
                link = (item.findtext('link') or '').strip()
                u = urllib.parse.urlsplit(link)
                host = urllib.parse.urlsplit(url).hostname
                if u.scheme != 'https' or u.netloc not in (host,host.removeprefix('www.'),'www.'+host):
                    continue
                title = ' '.join(html.unescape(item.findtext('title') or '').split())
                stamp = email.utils.parsedate_to_datetime(item.findtext('pubDate')).astimezone(tz)
                if not title or len(title)>320 or stamp>now:
                    continue
                if name in ['IT之家','雷峰网','NVIDIA'] and not re.search(r'人工智能|模型|智能体|机器人|机器学习|生成式|千问|豆包|智谱|\bAI|GPT|deepseek|agent|gemini|claude|copilot|codex',title,re.I):
                    continue
                rows[link]=[name,stamp.date().isoformat(),title,link]
            except (ValueError,TypeError,OverflowError,AttributeError):
                continue
        return sorted(rows.values(),key=lambda x:x[1],reverse=True)[:20]
    except Exception as error:
        print(name,type(error).__name__)
        return []

with concurrent.futures.ThreadPoolExecutor(6) as pool:
    batches = list(pool.map(collect,feeds))
if not any(batches):
    raise SystemExit('All feeds unavailable. Keeping previous index.')
merged = {r[3]:r for r in previous}
for batch in batches:
    merged.update({r[3]:r for r in batch})
rows = sorted(merged.values(),key=lambda x:x[1],reverse=True)[:350]
print('sources',sum(map(bool,batches)),'items',len(rows))
path.write_text(json.dumps(dict(at=now.strftime('%Y-%m-%d %H:%M'),rows=rows,ok=sum(map(bool,batches)),total=len(feeds)),ensure_ascii=False),encoding='utf8')
