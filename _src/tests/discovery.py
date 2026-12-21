"""Verify live HTML, crawler rules and public sitemap without relying on JavaScript."""
from concurrent.futures import ThreadPoolExecutor
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree
from subprocess import check_output
from pathlib import Path
import os
import re

base = 'https://fiveinio.com'


def get(path):
    body = check_output(['curl.exe' if os.name == 'nt' else 'curl',
                         '-fsS', '--max-time', '20', '--retry', '1', base + path])
    return body.decode('utf-8-sig').replace('\r\n', '\n').strip()


def check(url):
    assert url.startswith(base + '/')
    path = url[len(base):]
    for agent in agents:
        assert parser.can_fetch(agent, url), (agent, url)
    page = get(path)
    assert page == Path('.' + path + 'index.html').read_text(encoding='utf-8-sig').strip(), path
    assert re.search(r'<h1>.+?</h1>', page), path
    assert 'noindex' not in page, path


agents = ['Claude-SearchBot', 'Claude-User', 'OAI-SearchBot', 'ChatGPT-User',
          'PerplexityBot', 'Googlebot', 'bingbot', 'Google-Extended']
parser = RobotFileParser()
parser.parse(get('/robots.txt').splitlines())
xml = get('/sitemap.xml')
assert xml == Path('sitemap.xml').read_text().strip()
urls = [node.text for node in ElementTree.fromstring(xml).findall('.//{*}loc')]
with ThreadPoolExecutor(max_workers=4) as pool:
    list(pool.map(check, urls))
print(len(urls), 'live pages match local HTML. Allowed by robots.txt:', ', '.join(agents))
