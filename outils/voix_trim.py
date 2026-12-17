# Enlève les silences au début et à la fin des fichiers son (plus léger, et les morceaux de phrase s'enchaînent mieux)
import array, glob, sys, wave

root = sys.argv[1] if len(sys.argv) > 1 else "."
sub = sys.argv[2] if len(sys.argv) > 2 else "voix"
total = 0
for path in glob.glob(root + "/" + sub + "/*.wav"):
    w = wave.open(path, "rb"); params = w.getparams(); a = array.array("h", w.readframes(w.getnframes())); w.close()
    rate, pad, thr = params.framerate, int(params.framerate * 0.05), 400
    loud = [i for i in range(0, len(a), 40) if abs(a[i]) > thr]
    if not loud: continue
    start, end = max(0, loud[0] - pad), min(len(a), loud[-1] + pad)
    if start == 0 and end == len(a): continue
    out = wave.open(path, "wb"); out.setparams(params); out.writeframes(a[start:end].tobytes()); out.close()
    total += 1
print(total, "fichiers raccourcis")
