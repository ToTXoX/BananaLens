#!/usr/bin/env python3
"""
BananaLens — Zero-dependency Nano Banana (Gemini Image) API CLI.

Designed for agentic style-anchoring workflows:
  1. Stateless cold-start mode (no --ref): guarantees 100% pure-text blind tests
     with zero implicit multi-turn visual anchor leakage.
  2. Reference-anchored mode (--ref ...): passes 1+ clean style/character
     reference images for Track B high-consistency production or surgical Keep-Clause edits.
"""

from __future__ import annotations

import argparse
import base64
import datetime as dt
import json
import mimetypes
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com"
DEFAULT_API_VERSION = "v1beta"
DEFAULT_MODEL = "gemini-3.1-flash-image"
DEFAULT_AUTH_MODE = "header"

BASE_URL_ENV_VARS = (
    "GEMINI_API_BASE_URL",
    "GEMINI_BASE_URL",
    "GOOGLE_GEMINI_BASE_URL",
)

MODEL_ALIASES: dict[str, str] = {
    "nb3": "gemini-nano-banana-3",
    "nb2.1": "gemini-nano-banana-2.1",
    "nb21": "gemini-nano-banana-2.1",
    "lite": "gemini-3.1-flash-lite-image",
    "nb2-lite": "gemini-3.1-flash-lite-image",
    "flash": "gemini-3.1-flash-image",
    "nb2": "gemini-3.1-flash-image",
    "pro": "gemini-3-pro-image",
    "legacy": "gemini-2.5-flash-image",
    "nb1": "gemini-2.5-flash-image",
}

MIME_BY_EXT: dict[str, str] = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
}

EXT_BY_MIME: dict[str, str] = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "image/gif": ".gif",
}

RETRYABLE_HTTP_CODES = {429, 500, 502, 503, 504}


def load_dotenv_files() -> list[str]:
    """Load simple KEY=VALUE pairs from .env without overriding real env vars."""
    candidates: list[Path] = []
    cwd_env = Path.cwd() / ".env"
    candidates.append(cwd_env)

    # Also check repo root relative to this script: .agents/skills/banana-lens/scripts/nano_banana.py
    script_repo_root = Path(__file__).resolve().parents[4]
    repo_env = script_repo_root / ".env"
    if repo_env != cwd_env:
        candidates.append(repo_env)

    loaded: list[str] = []
    for env_path in candidates:
        if not env_path.is_file():
            continue
        try:
            text = env_path.read_text(encoding="utf-8")
        except OSError:
            continue
        for raw_line in text.splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, val = line.split("=", 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key and key not in os.environ:
                os.environ[key] = val
        loaded.append(str(env_path))
    return loaded


def resolve_model(raw_model: str | None) -> str:
    candidate = (raw_model or os.environ.get("NANO_BANANA_MODEL") or DEFAULT_MODEL).strip()
    if candidate.startswith("models/"):
        candidate = candidate[len("models/") :]
    return MODEL_ALIASES.get(candidate.lower(), candidate)


def resolve_api_key(cli_key: str | None) -> str | None:
    for val in (cli_key, os.environ.get("GEMINI_API_KEY"), os.environ.get("GOOGLE_API_KEY")):
        if val and val.strip():
            return val.strip()
    return None


def resolve_base_url(cli_base_url: str | None) -> tuple[str, str]:
    """Return (base_url, source_name)."""
    if cli_base_url and cli_base_url.strip():
        return cli_base_url.strip().rstrip("/"), "--base-url"
    for env_name in BASE_URL_ENV_VARS:
        val = os.environ.get(env_name)
        if val and val.strip():
            return val.strip().rstrip("/"), env_name
    return DEFAULT_BASE_URL, "default"


def resolve_api_version(cli_version: str | None) -> str:
    raw = cli_version if cli_version is not None else os.environ.get("GEMINI_API_VERSION", DEFAULT_API_VERSION)
    cleaned = raw.strip().strip("/")
    if cleaned.lower() in {"", "none", "off"}:
        return ""
    return cleaned


def resolve_auth_mode(cli_auth_mode: str | None) -> str:
    mode = (cli_auth_mode or os.environ.get("GEMINI_AUTH_MODE") or DEFAULT_AUTH_MODE).strip().lower()
    if mode not in {"header", "bearer", "query"}:
        raise ValueError(f"Unsupported auth mode '{mode}'. Choose from: header, bearer, query.")
    return mode


def build_endpoint(base_url: str, model: str, api_version: str = DEFAULT_API_VERSION) -> str:
    """Build Gemini :generateContent URL cleanly whether base_url includes /v1beta or not."""
    url = base_url.strip().rstrip("/")
    parsed = urllib.parse.urlparse(url)
    path = parsed.path.rstrip("/")

    if path.endswith(":generateContent"):
        return url

    version_suffixes = ("/v1beta", "/v1", "/v1alpha")
    has_version = any(path.endswith(suffix) for suffix in version_suffixes) or (
        bool(api_version) and path.endswith(f"/{api_version}")
    )

    encoded_model = urllib.parse.quote(model, safe="-._")
    if has_version or not api_version:
        return f"{url}/models/{encoded_model}:generateContent"
    return f"{url}/{api_version}/models/{encoded_model}:generateContent"


def detect_mime_type(path: Path) -> str:
    ext = path.suffix.lower()
    if ext in MIME_BY_EXT:
        return MIME_BY_EXT[ext]
    guessed, _ = mimetypes.guess_type(str(path))
    if guessed and guessed.startswith("image/"):
        return guessed
    raise ValueError(
        f"Unsupported reference image extension '{ext}' for {path}. "
        f"Supported: {', '.join(sorted(MIME_BY_EXT))}"
    )


def normalize_image_size(size: str | None) -> str | None:
    if not size:
        return None
    cleaned = size.strip().upper()
    return cleaned


def build_payload(
    prompt: str,
    ref_paths: list[Path],
    aspect_ratio: str | None,
    image_size: str | None,
    modalities: list[str],
    temperature: float | None,
) -> dict[str, Any]:
    parts: list[dict[str, Any]] = []
    for ref in ref_paths:
        mime = detect_mime_type(ref)
        raw_bytes = ref.read_bytes()
        encoded = base64.b64encode(raw_bytes).decode("ascii")
        parts.append(
            {
                "inlineData": {
                    "mimeType": mime,
                    "data": encoded,
                }
            }
        )
    parts.append({"text": prompt})

    gen_cfg: dict[str, Any] = {
        "responseModalities": modalities,
    }
    if temperature is not None:
        gen_cfg["temperature"] = temperature

    image_cfg: dict[str, Any] = {}
    if aspect_ratio:
        image_cfg["aspectRatio"] = aspect_ratio.strip()
    norm_size = normalize_image_size(image_size)
    if norm_size:
        image_cfg["imageSize"] = norm_size
    if image_cfg:
        gen_cfg["imageConfig"] = image_cfg

    return {
        "contents": [
            {
                "role": "user",
                "parts": parts,
            }
        ],
        "generationConfig": gen_cfg,
    }


def sanitize_payload_for_log(payload: dict[str, Any]) -> dict[str, Any]:
    cloned = json.loads(json.dumps(payload))
    for content in cloned.get("contents", []):
        for part in content.get("parts", []):
            if "inlineData" in part and "data" in part["inlineData"]:
                b64_len = len(part["inlineData"]["data"])
                part["inlineData"]["data"] = f"<base64:{b64_len} chars>"
    return cloned


def post_generate_content(
    endpoint: str,
    api_key: str,
    payload: dict[str, Any],
    timeout: int,
    retries: int,
    auth_mode: str = DEFAULT_AUTH_MODE,
) -> dict[str, Any]:
    body = json.dumps(payload).encode("utf-8")
    headers = {"Content-Type": "application/json"}
    request_url = endpoint
    if auth_mode == "header":
        headers["x-goog-api-key"] = api_key
    elif auth_mode == "bearer":
        headers["Authorization"] = f"Bearer {api_key}"
    elif auth_mode == "query":
        sep = "&" if "?" in endpoint else "?"
        request_url = f"{endpoint}{sep}key={urllib.parse.quote(api_key, safe='')}"

    last_error: Exception | None = None
    for attempt in range(retries + 1):
        req = urllib.request.Request(request_url, data=body, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                raw = resp.read().decode("utf-8")
                return json.loads(raw)
        except urllib.error.HTTPError as exc:
            err_body = ""
            try:
                err_body = exc.read().decode("utf-8", errors="replace")
            except Exception:
                pass
            if exc.code in RETRYABLE_HTTP_CODES and attempt < retries:
                time.sleep(2 ** attempt)
                last_error = RuntimeError(f"HTTP {exc.code}: {err_body}")
                continue
            raise RuntimeError(f"Nano Banana API HTTP {exc.code}: {err_body}") from exc
        except urllib.error.URLError as exc:
            if attempt < retries:
                time.sleep(2 ** attempt)
                last_error = exc
                continue
            raise RuntimeError(f"Network error calling Nano Banana API: {exc}") from exc

    raise RuntimeError(f"Nano Banana API failed after retries: {last_error}")


def extract_outputs(response: dict[str, Any]) -> tuple[list[tuple[bytes, str]], list[str]]:
    images: list[tuple[bytes, str]] = []
    texts: list[str] = []

    candidates = response.get("candidates") or []
    for cand in candidates:
        content = cand.get("content") or {}
        for part in content.get("parts") or []:
            if "text" in part and part["text"]:
                texts.append(str(part["text"]))
            inline = part.get("inlineData") or part.get("inline_data")
            if inline and inline.get("data"):
                mime = inline.get("mimeType") or inline.get("mime_type") or "image/png"
                img_bytes = base64.b64decode(inline["data"])
                images.append((img_bytes, mime))
    return images, texts


def save_images(
    images: list[tuple[bytes, str]],
    out_path: Path,
) -> list[str]:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    saved: list[str] = []
    for idx, (data, mime) in enumerate(images, 1):
        default_ext = EXT_BY_MIME.get(mime, ".png")
        if out_path.suffix:
            stem = out_path.stem
            ext = out_path.suffix
            target = out_path if idx == 1 else out_path.with_name(f"{stem}_{idx}{ext}")
        else:
            target = out_path.with_name(
                f"{out_path.name}{default_ext}" if idx == 1 else f"{out_path.name}_{idx}{default_ext}"
            )
        target.write_bytes(data)
        saved.append(str(target.resolve()))
    return saved


def mask_key(key: str | None) -> str:
    if not key:
        return "MISSING"
    if len(key) <= 8:
        return f"SET(len={len(key)})"
    return f"{key[:4]}...{key[-4:]} (len={len(key)})"


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="BananaLens CLI — Stateless & reference-anchored Nano Banana (Gemini Image) API caller."
    )
    parser.add_argument("--check-env", action="store_true", help="Inspect environment, key presence, model, and endpoint.")
    parser.add_argument("--dry-run", action="store_true", help="Validate inputs and print sanitized request payload without calling API.")
    parser.add_argument("--prompt", type=str, help="Prompt text directly on CLI.")
    parser.add_argument("--prompt-file", type=str, help="Path to UTF-8 text file containing the prompt.")
    parser.add_argument("--ref", action="append", default=[], help="Reference image path (repeatable). Omit for stateless cold-start mode.")
    parser.add_argument("--out", type=str, default="out/render.png", help="Output image path (default: out/render.png).")
    parser.add_argument(
        "--model",
        type=str,
        default=None,
        help=f"Model ID or alias ({', '.join(MODEL_ALIASES.keys())}). Default: {DEFAULT_MODEL}.",
    )
    parser.add_argument("--aspect-ratio", type=str, default=None, help="Aspect ratio, e.g. 1:1, 3:4, 4:3, 16:9, 2:3.")
    parser.add_argument("--image-size", type=str, default=None, help="Resolution tier, e.g. 1K, 2K, 4K.")
    parser.add_argument("--modalities", type=str, default="TEXT,IMAGE", help="Comma-separated response modalities (default: TEXT,IMAGE).")
    parser.add_argument("--temperature", type=float, default=None, help="Optional sampling temperature.")
    parser.add_argument(
        "--base-url",
        type=str,
        default=None,
        help=(
            f"Custom Gemini API base URL, with or without /v1beta (default: {DEFAULT_BASE_URL}). "
            f"Env: {', '.join(BASE_URL_ENV_VARS)}."
        ),
    )
    parser.add_argument(
        "--api-version",
        type=str,
        default=None,
        help=f"API version path segment when base URL omits it (default: {DEFAULT_API_VERSION}; pass 'none' to disable).",
    )
    parser.add_argument(
        "--auth-mode",
        type=str,
        default=None,
        choices=["header", "bearer", "query"],
        help="API key transport: header (x-goog-api-key, default), bearer (Authorization: Bearer), or query (?key=).",
    )
    parser.add_argument("--api-key", type=str, default=None, help="Gemini API key (prefer GEMINI_API_KEY env var).")
    parser.add_argument("--timeout", type=int, default=120, help="HTTP timeout in seconds (default: 120).")
    parser.add_argument("--retries", type=int, default=1, help="Retries on 429/5xx/network errors (default: 1).")
    parser.add_argument("--no-meta", action="store_true", help="Do not write companion *.meta.json file.")
    parser.add_argument("--json", action="store_true", help="Print machine-readable JSON result to stdout.")
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(sys.argv[1:] if argv is None else argv)
    loaded_dotenvs = load_dotenv_files()

    model = resolve_model(args.model)
    base_url, base_url_source = resolve_base_url(args.base_url)
    api_version = resolve_api_version(args.api_version)
    try:
        auth_mode = resolve_auth_mode(args.auth_mode)
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1
    api_key = resolve_api_key(args.api_key)
    endpoint = build_endpoint(base_url, model, api_version)

    if args.check_env:
        info = {
            "python": sys.version.split()[0],
            "dotenv_loaded": loaded_dotenvs,
            "api_key": mask_key(api_key),
            "ready": bool(api_key),
            "model": model,
            "base_url": base_url,
            "base_url_source": base_url_source,
            "api_version": api_version or None,
            "auth_mode": auth_mode,
            "endpoint": endpoint,
            "aliases": MODEL_ALIASES,
        }
        print(json.dumps(info, ensure_ascii=False, indent=2))
        return 0 if api_key else 2

    if bool(args.prompt) == bool(args.prompt_file):
        print("Error: provide exactly one of --prompt or --prompt-file.", file=sys.stderr)
        return 1

    if args.prompt_file:
        pfile = Path(args.prompt_file)
        if not pfile.is_file():
            print(f"Error: prompt file not found: {pfile}", file=sys.stderr)
            return 1
        prompt = pfile.read_text(encoding="utf-8").strip()
    else:
        prompt = args.prompt.strip()

    if not prompt:
        print("Error: prompt is empty.", file=sys.stderr)
        return 1

    ref_paths: list[Path] = []
    for raw_ref in args.ref:
        rp = Path(raw_ref)
        if not rp.is_file():
            print(f"Error: reference image not found: {rp}", file=sys.stderr)
            return 1
        ref_paths.append(rp)

    modalities = [m.strip().upper() for m in args.modalities.split(",") if m.strip()]
    if "IMAGE" not in modalities:
        modalities.append("IMAGE")

    try:
        payload = build_payload(
            prompt=prompt,
            ref_paths=ref_paths,
            aspect_ratio=args.aspect_ratio,
            image_size=args.image_size,
            modalities=modalities,
            temperature=args.temperature,
        )
    except Exception as exc:
        print(f"Error building request payload: {exc}", file=sys.stderr)
        return 1

    mode = "ref-anchored" if ref_paths else "cold-start"

    if args.dry_run:
        preview = {
            "dry_run": True,
            "mode": mode,
            "model": model,
            "base_url": base_url,
            "base_url_source": base_url_source,
            "auth_mode": auth_mode,
            "endpoint": endpoint,
            "api_key": mask_key(api_key),
            "out": str(Path(args.out).resolve()),
            "refs": [str(p.resolve()) for p in ref_paths],
            "payload": sanitize_payload_for_log(payload),
        }
        print(json.dumps(preview, ensure_ascii=False, indent=2))
        return 0

    if not api_key:
        print(
            "Error: missing GEMINI_API_KEY (or GOOGLE_API_KEY). "
            "Set it in your environment or .env file and retry.",
            file=sys.stderr,
        )
        return 2

    try:
        response = post_generate_content(
            endpoint=endpoint,
            api_key=api_key,
            payload=payload,
            timeout=args.timeout,
            retries=args.retries,
            auth_mode=auth_mode,
        )
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 3

    images, texts = extract_outputs(response)
    if not images:
        block_reason = response.get("promptFeedback") or response.get("candidates")
        print(
            f"Error: API returned no image parts. Companion text: {texts!r}; details: {json.dumps(block_reason, ensure_ascii=False)[:600]}",
            file=sys.stderr,
        )
        return 4

    out_path = Path(args.out)
    saved_paths = save_images(images, out_path)

    meta_path: str | None = None
    if not args.no_meta:
        meta_file = out_path.with_suffix(".meta.json") if out_path.suffix else out_path.with_name(f"{out_path.name}.meta.json")
        meta = {
            "timestamp": dt.datetime.now(dt.timezone.utc).isoformat(),
            "mode": mode,
            "model": model,
            "endpoint": endpoint,
            "aspect_ratio": args.aspect_ratio,
            "image_size": normalize_image_size(args.image_size),
            "refs": [str(p.resolve()) for p in ref_paths],
            "prompt": prompt,
            "saved_images": saved_paths,
            "companion_text": texts,
            "usage_metadata": response.get("usageMetadata"),
        }
        meta_file.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
        meta_path = str(meta_file.resolve())

    result = {
        "status": "ok",
        "mode": mode,
        "model": model,
        "saved_images": saved_paths,
        "meta_file": meta_path,
        "companion_text": texts,
    }
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print(f"[BananaLens] mode={mode} model={model}")
        for sp in saved_paths:
            print(f"  saved: {sp}")
        if meta_path:
            print(f"  meta:  {meta_path}")
        if texts:
            print(f"  text:  {' | '.join(texts)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
