# GhostWeights 👻⚖️

[![GhostWeights CI](https://github.com/dwayne-dcosta/ghostweights/actions/workflows/go.yml/badge.svg)](https://github.com/dwayne-dcosta/ghostweights/actions/workflows/go.yml)
[![PyPI version](https://img.shields.io/pypi/v/ghostweights?style=flat&logo=pypi&logoColor=white)](https://pypi.org/project/ghostweights/)
[![DOI](https://zenodo.org/badge/github/1465613136.svg)](https://doi.org/10.5281/zenodo.24976826)
[![Live Demo](https://img.shields.io/badge/Live_Demo-000000?style=flat&logo=vercel&logoColor=white)](https://ghostweights.vercel.app/)
[![Sponsor](https://img.shields.io/badge/Sponsor-EA4AAA?style=flat&logo=github-sponsors&logoColor=white)](https://github.com/sponsors/dwayne-dcosta)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Zero-Footprint Ephemeral Runtime & Lossless Tensor Compressor for Edge & Containerized LLMs**

GhostWeights eliminates NVMe SSD storage bloat and container cold-start duplication for local and containerized LLMs across **macOS, Linux, and Windows** (`.safetensors` & `.gguf`). It slices weights into 4MB indexed blocks (`GW02`), applies lossless **BF16/FP16 Byte-Plane Splitting** (separating exponent and mantissa byte planes before compression), mounts models virtually in volatile RAM on demand, and executes an automated **Ghost Wipe** on exit.

```text
                  [ Compressed Model File (.gw) ]
                                 │
              (ghostweights run / ghostweights container)
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│    Layer 1: GW02 Block Indexer & BF16 Byte-Plane Unshuffler     │
└────────────────────────────────┬────────────────────────────────┘
                                 │
          (On-Demand 4MB Chunk Decompression in ~64MB RAM)
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│      Layer 2: Zero-Copy Virtual Mount (HTTP Range / mmap)       │
└────────────────────────────────┬────────────────────────────────┘
                                 │
                     (Process Exit / SIGINT)
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│         Layer 3: Automated Ghost Wipe (Zero Disk Footprint)     │
└─────────────────────────────────────────────────────────────────┘
```

## Verified Hugging Face Benchmarks (Apple Silicon)

Tested across distinct LLM architectures (`BF16 .safetensors` and `Q4_K_M .gguf`):

| Model Artifact | Format | Original Size | Packed `.gw` Size | Net Disk Saved | Post-Exit Footprint |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Gemma-3-1B-IT` | `BF16 .safetensors` | 1,999,811,208 B (2.00 GB) | 1,420,586,406 B (1.42 GB) | **28.96% (579.2 MB)** | **0 Bytes** |
| `Gemma-3-1B-IT` | `Q4_K_M .gguf` | 806,058,272 B (806 MB) | 800,762,054 B (801 MB) | **0.66% (5.30 MB)** | **0 Bytes** |
| `Llama-3.2-1B-Instruct` | `BF16 .safetensors` | 2,471,645,608 B (2.47 GB) | 1,754,300,409 B (1.75 GB) | **29.02% (717.3 MB)** | **0 Bytes** |
| `Llama-3.2-1B-Instruct` | `Q4_K_M .gguf` | 807,694,464 B (808 MB) | 802,672,840 B (803 MB) | **0.62% (5.02 MB)** | **0 Bytes** |
| `Qwen2.5-1.5B-Instruct` | `BF16 .safetensors` | 3,087,467,144 B (3.09 GB) | 2,194,548,819 B (2.19 GB) | **28.92% (892.9 MB)** | **0 Bytes** |
| `Qwen2.5-1.5B-Instruct` | `Q4_K_M .gguf` | 1,117,320,736 B (1.12 GB) | 1,112,895,528 B (1.11 GB) | **0.40% (4.43 MB)** | **0 Bytes** |
| `SmolLM2-360M-Instruct` | `BF16 .safetensors` | 723,674,912 B (724 MB) | 513,550,894 B (514 MB) | **29.04% (210.1 MB)** | **0 Bytes** |
| `SmolLM2-360M-Instruct` | `Q4_K_M .gguf` | 270,590,880 B (271 MB) | 269,515,879 B (270 MB) | **0.40% (1.08 MB)** | **0 Bytes** |
| `Llama-3.3-70B-Instruct` *(projected, 512 MiB sample)* | `BF16 .safetensors` | 141.00 GB | 96.80 GB | **31.35% (44.20 GB)** | **0 Bytes** |

* **Constant ~64MB RAM Overhead:** The 16-block LRU cache (`16 × 4MB`) bounds memory overhead to ~64MB whether streaming a 1.5B or 70B+ parameter model (up to 16 PB theoretical ceiling).
* **Lossless Byte-Plane Splitting:** Separates interleaved `BF16/FP16` exponent and mantissa bytes per 4MB chunk, delivering **~29% lossless compression** on floating-point tensors while falling back automatically on pre-quantized 4-bit GGUFs.


### Hot-Path Runtime Throughput & Slice Latency (Apple Silicon)

Measured on a 256 MiB (`64 x 4 MiB` blocks) `BF16` tensor volume (`make bench`):

| Systems Metric | Measured Value |
| :--- | :--- |
| **`GW02` Byte-Plane Packing Throughput** | **509.8 MB/s** |
| **Cold Tail-Block Slice Latency** (4 KiB read at 252 MiB offset) | **28.69 ms** |
| **Warm LRU Cache Hit Latency** (subsequent 4 KiB read in block) | **0.43 ms** |
| **Bounded LRU Cache Memory Overhead** (`16 x 4 MiB` slots) | **64.0 MiB** ($O(1)$) |
| **Residual NVMe Disk Footprint Post-Ghost-Wipe** | **0 Bytes** |

## CLI Toolkit

### 0. Quick Install (`Go` & `Python`)
```bash
go install github.com/dwayne-dcosta/ghostweights/cmd/ghostweights@latest
pip install ghostweights
```

### 1. Build & Verify
```bash
make build
make test
```

### 2. Core Commands
```bash
# Non-destructive lossless compression (keeps original file)
./bin/ghostweights pack model.safetensors model.gw

# Compress, verify block integrity, and remove uncompressed source to reclaim disk space
./bin/ghostweights shrink model.safetensors model.gw

# Inspect GW02 header & compression stats
./bin/ghostweights inspect model.gw

# Mount virtually in RAM for local processes (wipes on exit)
./bin/ghostweights run model.gw -- bash -c 'curl -s -r 0-4095 $GHOSTWEIGHTS_URL | wc -c'

# Spin up an ephemeral Docker container wired to host RAM stream (destroys container + mount on exit)
./bin/ghostweights container model.gw python:3.11-slim -- python3 -c "import os; print(os.environ['GHOSTWEIGHTS_URL'])"
```

### 3. Python Context Manager SDK
```python
from sdk.python import load, pack

pack("model.safetensors", "model.gw")

with load("model.gw") as model:
    # Stream exact tensor byte slices directly from volatile RAM
    header_bytes = model.read_range(0, 4095)
# Ghost Wipe triggers automatically here
```

### 4. Streaming Tensor Slices into PyTorch / `safetensors`
```python
import json, struct
from ghostweights import load

with load("model.gw") as model:
    hlen = struct.unpack("<Q", model.read_range(0, 7))[0]
    hdr = json.loads(model.read_range(8, 8 + hlen - 1))
    s, e = hdr["model.embed_tokens.weight"]["data_offsets"]
    raw = model.read_range(8 + hlen + s, 8 + hlen + e - 1)
```

## Cross-Platform Support

GhostWeights compiles natively with zero external dependencies and is verified via GitHub Actions CI across all three major operating systems:

| Operating System | Architecture | Virtual Mount Adapter | Pre-Compiled Release Binary |
| :--- | :--- | :--- | :--- |
| **macOS** | Apple Silicon (`arm64`) & Intel (`amd64`) | `cli/mount_darwin.go` | `ghostweights-darwin-arm64` / `amd64` |
| **Linux** | `amd64` & `arm64` | `cli/mount_linux.go` (`/dev/shm`) | `ghostweights-linux-amd64` / `arm64` |
| **Windows** | `amd64` | `cli/mount_windows.go` | `ghostweights-windows-amd64.exe` |

## Reproducible Benchmarks & Research Paper

* **Reproduce Locally:** Run `make bench` to execute the 256 MiB `BF16` throughput and cold/warm HTTP Range slice latency suite (`python3 benchmarks/bench.py --hf` reproduces all four Hugging Face model runs).
* **Manuscript:** LaTeX sources and BibTeX references are maintained in [`paper/`](paper/).

## Citation

If you use GhostWeights in your research, benchmarks, or edge AI infrastructure, please cite:

```bibtex
@software{dcosta2026ghostweights,
  author       = {Dwayne Dcosta},
  title        = {{GhostWeights}: Lossless {BF16} Byte-Plane Compression and Zero-Persistence Ephemeral Tensor Streaming for Edge and Containerized {LLMs}},
  year         = {2026},
  version      = {1.3.0},
  doi          = {10.5281/zenodo.25191221},
  url          = {https://doi.org/10.5281/zenodo.25191221}
}
```
