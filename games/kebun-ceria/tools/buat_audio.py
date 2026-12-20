#!/usr/bin/env python3
"""Buat file suara Kebun Ceria dari audio/naskah.json dengan Gemini TTS.

Kunci API dibaca dari variabel lingkungan GEMINI_API_KEY atau dari file yang
ditunjuk --key-file. Kunci tidak pernah ditulis ke repo.

    GEMINI_API_KEY=... python3 tools/buat_audio.py            # buat file yang belum ada
    python3 tools/buat_audio.py --key-file ~/kunci --periksa  # buat lalu transkripsi ulang
    python3 tools/buat_audio.py --ulang hitung/kelinci-3      # buat ulang satu file
    python3 tools/buat_audio.py --batch 20 --periksa          # 20 baris per request (kuota gratis 10 request/hari/model)

File yang sudah ada dilewati. Hasil pemeriksaan disimpan di audio/laporan.json.
Butuh ffmpeg untuk memangkas jeda hening dan mengubah ke MP3.
"""
import argparse, base64, json, os, subprocess, sys, tempfile, time, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, "audio")
API = "https://generativelanguage.googleapis.com/v1beta/models/{}:generateContent"
STT_MODELS = ["gemini-3.6-flash", "gemini-3.7-flash", "gemini-3.8-flash"]


def post(model, body, key, timeout=120):
    req = urllib.request.Request(API.format(model), data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json", "x-goog-api-key": key})
    return json.load(urllib.request.urlopen(req, timeout=timeout))


def retry(fn, tries=8, wait=10):
    for i in range(tries):
        try:
            return fn()
        except urllib.error.HTTPError as e:
            raw = e.read().decode()
            if e.code in (400, 401, 403):
                raise RuntimeError(f"HTTP {e.code}: {raw[:200]}")
            delay = wait * (i + 1)
            if e.code == 429:  # ikuti retryDelay dari server bila ada
                try:
                    for det in json.loads(raw)["error"].get("details", []):
                        for v in det.get("violations", []):
                            print(f"  kuota: {v.get('quotaId')} = {v.get('quotaValue')}", flush=True)
                        if "retryDelay" in det:
                            # retryDelay kadang menunjuk ke reset harian padahal batas per menit; batasi 65 dtk
                            delay = max(delay, min(65.0, float(det["retryDelay"].rstrip("s")) + 2))
                except (ValueError, KeyError):
                    pass
            print(f"  HTTP {e.code}, tunggu {delay:.0f} dtk ({i + 1}/{tries})", flush=True)
            time.sleep(delay)
        except Exception as e:  # timeout, koneksi terputus
            print(f"  {type(e).__name__}, coba lagi ({i + 1}/{tries})", flush=True)
            time.sleep(wait * (i + 1))
    raise RuntimeError("gagal setelah beberapa percobaan")


def tts(line, cfg, key, wav_path):
    prompt = (f"# AUDIO PROFILE: {cfg['profile']}\n## DIRECTOR'S NOTES: {cfg['notes']}\n"
              f"## TRANSCRIPT:\n{line['text']}")
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {
                "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": cfg["voice"]}}}}}
    d = retry(lambda: post(cfg["model"], body, key))
    data = base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    if data[:4] != b"RIFF":  # PCM mentah 24 kHz 16-bit mono
        import wave
        with wave.open(wav_path, "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(data)
    else:
        open(wav_path, "wb").write(data)


def to_mp3(wav_path, mp3_path):
    os.makedirs(os.path.dirname(mp3_path), exist_ok=True)
    trim = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,"
            "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.1,areverse,"
            "loudnorm=I=-16:TP=-1.5:LRA=11")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav_path, "-af", trim, "-ar", "24000",
                    "-ac", "1", "-b:a", "40k", mp3_path], check=True)


def transcribe(mp3_path, key):
    body = {"contents": [{"parts": [
        {"inlineData": {"mimeType": "audio/mp3", "data": base64.b64encode(open(mp3_path, "rb").read()).decode()}},
        {"text": "Tulis kata-kata yang diucapkan dalam audio ini persis, tanpa tambahan apa pun."}]}]}
    last = None
    for m in STT_MODELS:
        try:
            d = retry(lambda: post(m, body, key, timeout=90), tries=2, wait=5)
            return d["candidates"][0]["content"]["parts"][0]["text"].strip()
        except RuntimeError as e:
            last = e
    raise last


def norm(s):
    return "".join(c for c in s.lower() if c.isalnum() or c == " ").split()


def tts_batch(lines, cfg, key, wav_path, model=None):
    """Bacakan beberapa baris dalam satu request, dipisah jeda hening."""
    transcript = "\n".join(l["text"] for l in lines)
    notes = cfg["notes"] + (" Read every line as its own sentence, and leave a clear silent pause of about"
                            " two seconds after each line.")
    prompt = f"# AUDIO PROFILE: {cfg['profile']}\n## DIRECTOR'S NOTES: {notes}\n## TRANSCRIPT:\n{transcript}"
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {
                "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": cfg["voice"]}}}}}
    d = retry(lambda: post(model or cfg["model"], body, key, timeout=300), tries=3)
    try:
        data = base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
    except (KeyError, IndexError):
        reason = (d.get("candidates") or [{}])[0].get("finishReason", "tanpa candidates")
        raise RuntimeError(f"model tidak mengembalikan audio (finishReason={reason})")
    if data[:4] != b"RIFF":
        import wave
        with wave.open(wav_path, "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(data)
    else:
        open(wav_path, "wb").write(data)


def split_on_silence(wav_path, n):
    """Cari n potongan ucapan. Coba beberapa ambang hening; kembalikan [(mulai, selesai)] atau None."""
    import re
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                wav_path], capture_output=True, text=True).stdout)
    for noise in (-40, -35, -45, -30):
        for d in (0.7, 0.5, 0.9, 1.2, 0.35):
            out = subprocess.run(["ffmpeg", "-v", "info", "-i", wav_path, "-af",
                                  f"silencedetect=n={noise}dB:d={d}", "-f", "null", "-"],
                                 capture_output=True, text=True).stderr
            starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
            ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
            segs, cur = [], 0.0
            for a, b in zip(starts, ends + [dur] * (len(starts) - len(ends))):
                if a - cur > 0.15:
                    segs.append((cur, a))
                cur = b
            if dur - cur > 0.15:
                segs.append((cur, dur))
            if len(segs) == n:
                return segs
    return None


def cut(wav_path, a, b, out_wav):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav_path, "-ss", f"{max(0, a - 0.05):.3f}",
                    "-to", f"{b + 0.12:.3f}", out_wav], check=True)


def run_batches(naskah, key, a, laporan, lap_path):
    todo = [l for l in naskah["baris"]
            if not os.path.exists(os.path.join(AUDIO, l["id"] + ".mp3")) or l["id"] in a.ulang]
    groups = {}
    for l in todo:
        groups.setdefault(l["voice"], []).append(l)
    gagal = []
    for voice, lines in groups.items():
        cfg = naskah["suara"][voice]
        chunks = [lines[i:i + a.batch] for i in range(0, len(lines), a.batch)]
        for ci, chunk in enumerate(chunks, 1):
            print(f"[{voice} {ci}/{len(chunks)}] {len(chunk)} baris: {chunk[0]['id']} .. {chunk[-1]['id']}", flush=True)
            with tempfile.TemporaryDirectory() as tmp:
                wav = os.path.join(tmp, "batch.wav")
                try:
                    tts_batch(chunk, cfg, key, wav, a.model)
                except RuntimeError as e:
                    print(f"  GAGAL: {e}", flush=True); gagal += [l["id"] for l in chunk]; continue
                finally:
                    time.sleep(a.jeda)
                segs = split_on_silence(wav, len(chunk))
                if not segs:
                    keep = os.path.join(AUDIO, "..", "tools", f"gagal-potong-{voice}-{ci}.wav")
                    subprocess.run(["cp", wav, keep])
                    print(f"  jumlah potongan tidak sama dengan {len(chunk)} baris; disimpan di {keep}", flush=True)
                    gagal += [l["id"] for l in chunk]; continue
                heard_all = None
                if a.periksa and voice == "nek":
                    try:
                        mp3_all = os.path.join(tmp, "all.mp3"); to_mp3(wav, mp3_all)
                        heard_all = transcribe(mp3_all, key)
                    except RuntimeError as e:
                        print(f"  transkripsi gagal: {e}", flush=True)
                for l, (s0, s1) in zip(chunk, segs):
                    part = os.path.join(tmp, "p.wav"); cut(wav, s0, s1, part)
                    to_mp3(part, os.path.join(AUDIO, l["id"] + ".mp3"))
                    laporan[l["id"]] = {"teks": l["text"], "model": a.model or cfg["model"], "detik": round(s1 - s0, 2)}
                if heard_all is not None:
                    want, got = norm(" ".join(l["text"] for l in chunk)), norm(heard_all)
                    ok = want == got
                    for l in chunk:
                        laporan[l["id"]]["batch_cocok"] = ok
                    print(f"  transkripsi batch cocok={ok}" + ("" if ok else f"\n  terdengar: {heard_all!r}"), flush=True)
                json.dump(laporan, open(lap_path, "w"), ensure_ascii=False, indent=1)
                print(f"  {len(chunk)} file disimpan", flush=True)
    print("selesai" + (f"; gagal: {gagal}" if gagal else ""), flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--key-file")
    ap.add_argument("--periksa", action="store_true", help="transkripsi ulang setiap file baru")
    ap.add_argument("--ulang", nargs="*", default=[], help="id yang dibuat ulang walau sudah ada")
    ap.add_argument("--jeda", type=float, default=7, help="detik antar request TTS (batas per menit)")
    ap.add_argument("--batch", type=int, default=0, help="baca N baris per request lalu potong di jeda hening (hemat kuota)")
    ap.add_argument("--model", help="ganti model TTS untuk semua suara")
    ap.add_argument("--hanya", help="hanya id yang diawali teks ini, mis. angka/")
    a = ap.parse_args()
    key = open(a.key_file).read().strip() if a.key_file else os.environ.get("GEMINI_API_KEY", "")
    if not key:
        sys.exit("Set GEMINI_API_KEY atau --key-file")
    naskah = json.load(open(os.path.join(AUDIO, "naskah.json")))
    lap_path = os.path.join(AUDIO, "laporan.json")
    laporan = json.load(open(lap_path)) if os.path.exists(lap_path) else {}
    if a.hanya:
        naskah["baris"] = [l for l in naskah["baris"] if l["id"].startswith(a.hanya)]
    if a.batch:
        return run_batches(naskah, key, a, laporan, lap_path)
    baris = naskah["baris"]
    gagal = []
    for i, line in enumerate(baris, 1):
        mp3 = os.path.join(AUDIO, line["id"] + ".mp3")
        if os.path.exists(mp3) and line["id"] not in a.ulang:
            continue
        print(f"[{i}/{len(baris)}] {line['id']}: {line['text']}", flush=True)
        try:
            with tempfile.TemporaryDirectory() as tmp:
                wav = os.path.join(tmp, "x.wav")
                tts(line, naskah["suara"][line["voice"]], key, wav)
                to_mp3(wav, mp3)
        except RuntimeError as e:
            print(f"  GAGAL: {e}", flush=True)
            gagal.append(line["id"])
            continue
        finally:
            time.sleep(a.jeda)
        entry = {"teks": line["text"]}
        if a.periksa and line["voice"] == "nek":
            try:
                heard = transcribe(mp3, key)
                entry["terdengar"] = heard
                entry["cocok"] = norm(heard) == norm(line["text"])
            except RuntimeError as e:
                entry["terdengar"] = None
                entry["cocok"] = None
                print(f"  transkripsi gagal: {e}", flush=True)
            print(f"  -> {entry.get('terdengar')!r} cocok={entry.get('cocok')}", flush=True)
        laporan[line["id"]] = entry
        json.dump(laporan, open(lap_path, "w"), ensure_ascii=False, indent=1)
    print("selesai" + (f"; gagal: {gagal}" if gagal else ""), flush=True)


if __name__ == "__main__":
    main()
