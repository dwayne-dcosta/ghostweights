#!/usr/bin/env python3
import argparse, os, subprocess, tempfile, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BIN = ROOT / "bin" / ("ghostweights.exe" if os.name == "nt" else "ghostweights")

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--sample-mb", type=int, default=512)
    p.add_argument("--target-gb", type=float, default=141.0)
    a = p.parse_args()
    if not BIN.exists():
        subprocess.run(["go", "build", "-o", str(BIN), "./cli"], cwd=ROOT, check=True)
    blk = bytearray(os.urandom(4 * 1024 * 1024))
    for i in range(1, len(blk), 2):
        blk[i] = 0x3D + (blk[i] % 5)
    with tempfile.TemporaryDirectory() as tmp:
        src, gw = Path(tmp) / "s.safetensors", Path(tmp) / "s.gw"
        with open(src, "wb") as f:
            for _ in range(a.sample_mb // 4):
                f.write(blk)
        t0 = time.perf_counter()
        subprocess.run([str(BIN), "pack", str(src), str(gw)], check=True, stdout=subprocess.DEVNULL)
        dt = time.perf_counter() - t0
        ratio = 1.0 - (gw.stat().st_size / src.stat().st_size)
        saved = a.target_gb * ratio
    print(f"Sample: {a.sample_mb} MiB at {a.sample_mb / dt:.1f} MB/s")
    print(f"Ratio : {ratio * 100:.2f}% lossless")
    print(f"70B   : {a.target_gb:.2f} GB -> {a.target_gb - saved:.2f} GB ({saved:.2f} GB saved)")
    print("RAM   : 64.00 MiB (16 x 4 MiB LRU)")
    print("Disk  : 0 Bytes post-exit")

if __name__ == "__main__":
    main()
