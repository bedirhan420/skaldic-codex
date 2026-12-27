"""Skaldic Codex — sahne anlatımlarını yapay zekâ sesiyle MP3'e çevirir.

Motor seçimi (ortam değişkenleriyle):
  AZURE_SPEECH_KEY + AZURE_SPEECH_REGION  -> Microsoft Azure sinirsel ses (varsayılan tr-TR-AhmetNeural; AZURE_VOICE ile değişir)
  ELEVENLABS_API_KEY (+ ELEVENLABS_VOICE_ID) -> ElevenLabs eleven_multilingual_v2
  hiçbiri yoksa                              -> Piper (açık kaynak, çevrimdışı), PIPER_MODEL yolundaki .onnx ses modeli

Girdi: tools/narration/scripts.json (extract.js çıktısı)
Çıktı: audio/narr/<film>/<sahne>-<özet>.mp3 ve audio/narr/manifest.json
Var olan ve metni değişmemiş dosyalar yeniden üretilmez.
"""
import json, os, subprocess, sys, tempfile, wave, urllib.request
from xml.sax.saxutils import escape

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "audio", "narr")
scripts = json.load(open(os.path.join(ROOT, "tools", "narration", "scripts.json"), encoding="utf-8"))

AZ_KEY, AZ_REG = os.environ.get("AZURE_SPEECH_KEY"), os.environ.get("AZURE_SPEECH_REGION")
EL_KEY = os.environ.get("ELEVENLABS_API_KEY")
if AZ_KEY and AZ_REG:
    ENGINE, VOICE = "azure", os.environ.get("AZURE_VOICE") or "tr-TR-AhmetNeural"
elif EL_KEY:
    ENGINE, VOICE = "elevenlabs", os.environ.get("ELEVENLABS_VOICE_ID") or "onwK4e9ZLuTAKqWW03F9"
else:
    ENGINE, VOICE = "piper", os.path.basename(os.environ.get("PIPER_MODEL", "tr_TR-fahrettin-medium.onnx")).replace(".onnx", "")

def to_mp3(src, dst):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ac", "1", "-ar", "24000", "-codec:a", "libmp3lame", "-b:a", "64k", dst], check=True)

piper_voice = None
def synth_piper(text, dst):
    global piper_voice
    if piper_voice is None:
        from piper.voice import PiperVoice
        m = os.environ.get("PIPER_MODEL", "tr_TR-fahrettin-medium.onnx")
        piper_voice = PiperVoice.load(m, config_path=m + ".json")
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        path = tf.name
    with wave.open(path, "wb") as wf:
        piper_voice.synthesize(text, wf, length_scale=float(os.environ.get("PIPER_LENGTH", "1.08")), sentence_silence=0.35)
    to_mp3(path, dst); os.remove(path)

def synth_azure(text, dst):
    ssml = ("<speak version='1.0' xml:lang='tr-TR' xmlns='http://www.w3.org/2001/10/synthesis' xmlns:mstts='https://www.w3.org/2001/mstts'>"
            f"<voice name='{VOICE}'><mstts:express-as style='narration-professional'><prosody rate='-6%'>{escape(text)}</prosody></mstts:express-as></voice></speak>")
    req = urllib.request.Request(f"https://{AZ_REG}.tts.speech.microsoft.com/cognitiveservices/v1", data=ssml.encode("utf-8"), method="POST", headers={
        "Ocp-Apim-Subscription-Key": AZ_KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3", "User-Agent": "skaldic-codex"})
    data = urllib.request.urlopen(req, timeout=120).read()
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
        tf.write(data); path = tf.name
    to_mp3(path, dst); os.remove(path)

def synth_eleven(text, dst):
    body = json.dumps({"text": text, "model_id": "eleven_multilingual_v2", "voice_settings": {"stability": 0.55, "similarity_boost": 0.75, "style": 0.2}}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128", data=body, method="POST",
                                 headers={"xi-api-key": EL_KEY, "Content-Type": "application/json", "Accept": "audio/mpeg"})
    data = urllib.request.urlopen(req, timeout=180).read()
    with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
        tf.write(data); path = tf.name
    to_mp3(path, dst); os.remove(path)

SYN = {"piper": synth_piper, "azure": synth_azure, "elevenlabs": synth_eleven}[ENGINE]
man_path = os.path.join(OUT, "manifest.json")
old = json.load(open(man_path, encoding="utf-8")) if os.path.exists(man_path) else {}
same_engine = old.get("engine") == ENGINE and old.get("voice") == VOICE
files, keep, made = {}, set(), 0
for s in scripts:
    rel = f"audio/narr/{s['film']}/{s['i']}-{s['id']}.mp3"
    dst = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if not (same_engine and os.path.exists(dst)):
        print(f"[{ENGINE}] {s['film']} #{s['i']}: {s['say'][:60]}…", flush=True)
        SYN(s["say"], dst); made += 1
    files.setdefault(s["film"], {})[str(s["i"])] = rel
    keep.add(os.path.abspath(dst))
# eskiyen dosyaları sil
for d, _, fs in os.walk(OUT):
    for f in fs:
        p = os.path.abspath(os.path.join(d, f))
        if f.endswith(".mp3") and p not in keep:
            os.remove(p)
json.dump({"engine": ENGINE, "voice": VOICE, "files": files}, open(man_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"Bitti: {made} yeni dosya, toplam {len(scripts)} sahne ({ENGINE} · {VOICE}).")
